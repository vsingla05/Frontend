import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { todoAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingTodo, setEditingTodo] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  // Load todos on component mount
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      setLoading(true);
      const response = await todoAPI.getTodos();
      setTodos(response.data);
    } catch (error) {
      console.error('Error loading todos:', error);
      setError('Failed to load todos. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      const response = await todoAPI.createTodo(newTodo.trim());
      setTodos([...todos, response.data]);
      setNewTodo('');
      setError('');
    } catch (error) {
      console.error('Error creating todo:', error);
      setError('Failed to create todo. Please try again.');
    }
  };

  const handleUpdateTodo = async (id, updates) => {
    try {
      const response = await todoAPI.updateTodo(id, updates);
      setTodos(todos.map(todo => 
        todo.id === id ? response.data : todo
      ));
      setError('');
    } catch (error) {
      console.error('Error updating todo:', error);
      setError('Failed to update todo. Please try again.');
    }
  };

  const handleDeleteTodo = async (id) => {
    if (!window.confirm('Are you sure you want to delete this todo?')) return;

    try {
      await todoAPI.deleteTodo(id);
      setTodos(todos.filter(todo => todo.id !== id));
      setError('');
    } catch (error) {
      console.error('Error deleting todo:', error);
      setError('Failed to delete todo. Please try again.');
    }
  };

  const handleStatusToggle = async (id, currentStatus) => {
    const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
    await handleUpdateTodo(id, { status: newStatus });
  };

  const startEditing = (todo) => {
    setEditingTodo(todo.id);
    setEditTitle(todo.title);
  };

  const cancelEditing = () => {
    setEditingTodo(null);
    setEditTitle('');
  };

  const saveEdit = async (id) => {
    if (!editTitle.trim()) return;
    
    await handleUpdateTodo(id, { title: editTitle.trim() });
    setEditingTodo(null);
    setEditTitle('');
  };

  const completedTodos = todos.filter(todo => todo.status === 'completed');
  const pendingTodos = todos.filter(todo => todo.status === 'pending');

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="user-info">
            <h1>Welcome, {user?.username}!</h1>
            <p>Manage your todos and stay organized</p>
          </div>
          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        {error && <div className="error-message">{error}</div>}

        {/* Add New Todo */}
        <section className="add-todo-section">
          <form onSubmit={handleCreateTodo} className="add-todo-form">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="What needs to be done?"
              className="todo-input"
              maxLength="200"
            />
            <button type="submit" className="add-btn">
              Add Todo
            </button>
          </form>
        </section>

        {/* Loading State */}
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading your todos...</p>
          </div>
        ) : (
          <div className="todos-container">
            {/* Todo Statistics */}
            <div className="todo-stats">
              <div className="stat-card">
                <h3>{todos.length}</h3>
                <p>Total Tasks</p>
              </div>
              <div className="stat-card">
                <h3>{pendingTodos.length}</h3>
                <p>Pending</p>
              </div>
              <div className="stat-card">
                <h3>{completedTodos.length}</h3>
                <p>Completed</p>
              </div>
            </div>

            {/* Pending Todos */}
            <section className="todos-section">
              <h2>Pending Tasks ({pendingTodos.length})</h2>
              {pendingTodos.length === 0 ? (
                <div className="empty-state">
                  <p>No pending tasks. Great job! 🎉</p>
                </div>
              ) : (
                <div className="todos-list">
                  {pendingTodos.map(todo => (
                    <div key={todo.id} className="todo-item pending">
                      <div className="todo-content">
                        <input
                          type="checkbox"
                          checked={false}
                          onChange={() => handleStatusToggle(todo.id, todo.status)}
                          className="todo-checkbox"
                        />
                        {editingTodo === todo.id ? (
                          <div className="edit-form">
                            <input
                              type="text"
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              className="edit-input"
                              onKeyPress={(e) => {
                                if (e.key === 'Enter') saveEdit(todo.id);
                                if (e.key === 'Escape') cancelEditing();
                              }}
                              autoFocus
                            />
                            <div className="edit-actions">
                              <button onClick={() => saveEdit(todo.id)} className="save-btn">
                                Save
                              </button>
                              <button onClick={cancelEditing} className="cancel-btn">
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="todo-text">
                            <span className="todo-title">{todo.title}</span>
                            <span className="todo-date">
                              Created: {new Date(todo.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        )}
                      </div>
                      {editingTodo !== todo.id && (
                        <div className="todo-actions">
                          <button
                            onClick={() => startEditing(todo)}
                            className="edit-btn"
                            title="Edit"
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => handleDeleteTodo(todo.id)}
                            className="delete-btn"
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Completed Todos */}
            <section className="todos-section">
              <h2>Completed Tasks ({completedTodos.length})</h2>
              {completedTodos.length === 0 ? (
                <div className="empty-state">
                  <p>No completed tasks yet.</p>
                </div>
              ) : (
                <div className="todos-list">
                  {completedTodos.map(todo => (
                    <div key={todo.id} className="todo-item completed">
                      <div className="todo-content">
                        <input
                          type="checkbox"
                          checked={true}
                          onChange={() => handleStatusToggle(todo.id, todo.status)}
                          className="todo-checkbox"
                        />
                        <div className="todo-text">
                          <span className="todo-title">{todo.title}</span>
                          <span className="todo-date">
                            Completed: {new Date(todo.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="todo-actions">
                        <button
                          onClick={() => handleDeleteTodo(todo.id)}
                          className="delete-btn"
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;