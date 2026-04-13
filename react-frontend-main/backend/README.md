# Code Academy Gatekeeper - Backend

Node.js Express server providing authentication APIs for the Code Academy Gatekeeper App.

## 🚀 Features

- JWT-based authentication
- bcrypt password hashing
- JSON file-based user storage
- CORS enabled for frontend communication
- RESTful API endpoints
- Input validation and error handling

## 📋 API Endpoints

### Authentication
- `POST /api/signup` - Register new user
- `POST /api/login` - User login
- `POST /api/verify-token` - Verify JWT token

### User Management (Protected)
- `GET /api/profile` - Get user profile
- `GET /api/students` - Get all students

### Health Check
- `GET /api/health` - Server health check

## 🛠️ Setup

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. For development:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

## 📁 File Structure

- `server.js` - Main server file
- `package.json` - Dependencies and scripts
- `users.json` - User data storage (auto-created)
- `users.sample.json` - Sample user data

## 🔐 Security

- Passwords are hashed using bcrypt
- JWT tokens for session management
- CORS configured for React frontend
- Input validation on all endpoints

## 🛠️ Dependencies

- express - Web framework
- cors - Cross-origin resource sharing
- bcryptjs - Password hashing
- jsonwebtoken - JWT token handling