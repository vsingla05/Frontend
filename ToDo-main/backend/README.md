# Todo App Backend

Node.js Express server providing REST API for the Todo Application with user authentication and session management.

## Features

- JWT-based authentication
- User registration and login
- CRUD operations for todos
- User-specific data isolation
- Password hashing with bcrypt
- JSON file-based data storage

## API Endpoints

### Authentication
- `POST /api/signup` - Register new user
- `POST /api/login` - User login  
- `GET /api/verify` - Verify JWT token

### Todos
- `GET /api/todos` - Get user's todos (requires auth)
- `POST /api/todos` - Create new todo (requires auth)
- `PUT /api/todos/:id` - Update todo (requires auth)
- `DELETE /api/todos/:id` - Delete todo (requires auth)

### Health
- `GET /api/health` - Server health check

## Data Storage

- `users.json` - User accounts with hashed passwords
- `todos.json` - Todo items linked to user IDs

## Installation

```bash
npm install
```

## Usage

```bash
# Development
npm start

# With nodemon (if installed)
npm run dev
```

Server runs on http://localhost:5000

## Environment

- Node.js 14+
- Express.js framework
- JWT for authentication
- bcryptjs for password hashing