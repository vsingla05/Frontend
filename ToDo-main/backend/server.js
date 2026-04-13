const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());

// File paths
const USERS_FILE = path.join(__dirname, 'users.json');
const TODOS_FILE = path.join(__dirname, 'todos.json');

// Utility functions to read/write JSON files
const readUsers = async () => {
    try {
        const data = await fs.readFile(USERS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

const writeUsers = async (users) => {
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
};

const readTodos = async () => {
    try {
        const data = await fs.readFile(TODOS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

const writeTodos = async (todos) => {
    await fs.writeFile(TODOS_FILE, JSON.stringify(todos, null, 2));
};

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
};

// Authentication Routes

// Signup endpoint
app.post('/api/signup', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required' });
        }

        if (password.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters long' });
        }

        const users = await readUsers();
        
        // Check if user already exists
        const existingUser = users.find(user => user.username === username);
        if (existingUser) {
            return res.status(400).json({ error: 'Username already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create new user with unique ID
        const newUser = {
            id: uuidv4(),
            username,
            password: hashedPassword,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        await writeUsers(users);

        // Generate JWT token
        const token = jwt.sign(
            { id: newUser.id, username: newUser.username },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(201).json({
            message: 'User created successfully',
            token,
            user: {
                id: newUser.id,
                username: newUser.username
            }
        });

    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Login endpoint
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required' });
        }

        const users = await readUsers();
        const user = users.find(u => u.username === username);

        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Check password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user.id, username: user.username },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                username: user.username
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Verify token endpoint
app.get('/api/verify', authenticateToken, (req, res) => {
    res.json({
        valid: true,
        user: {
            id: req.user.id,
            username: req.user.username
        }
    });
});

// Todo Routes

// Get all todos for the authenticated user
app.get('/api/todos', authenticateToken, async (req, res) => {
    try {
        const todos = await readTodos();
        const userTodos = todos.filter(todo => todo.userId === req.user.id);
        res.json(userTodos);
    } catch (error) {
        console.error('Get todos error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Create a new todo
app.post('/api/todos', authenticateToken, async (req, res) => {
    try {
        const { title, status = 'pending' } = req.body;

        if (!title) {
            return res.status(400).json({ error: 'Title is required' });
        }

        const todos = await readTodos();
        
        const newTodo = {
            id: uuidv4(),
            userId: req.user.id,
            title: title.trim(),
            status,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        todos.push(newTodo);
        await writeTodos(todos);

        res.status(201).json(newTodo);

    } catch (error) {
        console.error('Create todo error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Update a todo
app.put('/api/todos/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, status } = req.body;

        const todos = await readTodos();
        const todoIndex = todos.findIndex(todo => todo.id === id && todo.userId === req.user.id);

        if (todoIndex === -1) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        // Update todo
        if (title !== undefined) {
            todos[todoIndex].title = title.trim();
        }
        if (status !== undefined) {
            todos[todoIndex].status = status;
        }
        todos[todoIndex].updatedAt = new Date().toISOString();

        await writeTodos(todos);

        res.json(todos[todoIndex]);

    } catch (error) {
        console.error('Update todo error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Delete a todo
app.delete('/api/todos/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;

        const todos = await readTodos();
        const todoIndex = todos.findIndex(todo => todo.id === id && todo.userId === req.user.id);

        if (todoIndex === -1) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        const deletedTodo = todos.splice(todoIndex, 1)[0];
        await writeTodos(todos);

        res.json({ message: 'Todo deleted successfully', todo: deletedTodo });

    } catch (error) {
        console.error('Delete todo error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Todo App Backend is running!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Todo App Backend running on http://localhost:${PORT}`);
    console.log(`📊 API endpoints available at http://localhost:${PORT}/api`);
});