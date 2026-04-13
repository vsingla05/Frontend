import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Authentication API
export const authAPI = {
  signup: (username, password) => 
    api.post('/signup', { username, password }),
  
  login: (username, password) => 
    api.post('/login', { username, password }),
  
  verifyToken: () => 
    api.get('/verify'),
};

// Todo API
export const todoAPI = {
  getTodos: () => 
    api.get('/todos'),
  
  createTodo: (title, status = 'pending') => 
    api.post('/todos', { title, status }),
  
  updateTodo: (id, updates) => 
    api.put(`/todos/${id}`, updates),
  
  deleteTodo: (id) => 
    api.delete(`/todos/${id}`),
};

export default api;