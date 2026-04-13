# Code Academy Gatekeeper App

A full-stack authentication system built with React frontend and Node.js backend that serves as a "gatekeeper" for Code Academy students.

## 🏗️ Project Structure

```
AssignmentROLLNOreactbackend/
├── backend/                 # Node.js Express Server
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   ├── users.json          # User data storage (created automatically)
│   └── users.sample.json   # Sample user data
└── frontend/               # React Application
    ├── src/
    │   ├── components/     # Reusable components
    │   ├── contexts/       # React contexts
    │   ├── pages/          # Page components
    │   ├── services/       # API services
    │   └── App.tsx         # Main app component
    ├── package.json        # Frontend dependencies
    └── public/             # Static assets
```

## 🚀 Features

### Authentication System
- **🚪 Signup Door**: New student registration
- **🔑 Login Door**: Existing student login
- **🔐 JWT Authentication**: Secure token-based auth
- **🛡️ Password Hashing**: bcrypt for secure password storage

### React Frontend
- **⚛️ Modern React**: TypeScript with hooks and context
- **🎨 Glassmorphism UI**: Beautiful modern design
- **📱 Responsive**: Works on all devices
- **🔄 Real-time Validation**: Form validation with error handling
- **🛡️ Protected Routes**: Secure page access

### Node.js Backend
- **🚀 Express Server**: RESTful API endpoints
- **📁 JSON Storage**: Simple file-based user storage
- **🔒 CORS Enabled**: Cross-origin resource sharing
- **🔐 Middleware**: Authentication and request handling

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/SahilGarg15/AssignmentROLLNOreactbackend.git
cd AssignmentROLLNOreactbackend
```

### 2. Setup Backend
```bash
cd backend
npm install
npm start
```
The backend server will run on `http://localhost:5000`

### 3. Setup Frontend (New Terminal)
```bash
cd frontend
npm install
npm start
```
The React app will run on `http://localhost:3000`

## 📋 API Endpoints

### Authentication
- `POST /api/signup` - Register new user
- `POST /api/login` - User login
- `POST /api/verify-token` - Verify JWT token

### User Management
- `GET /api/profile` - Get user profile (protected)
- `GET /api/students` - Get all students (protected)
- `GET /api/health` - Health check

## 🎯 Usage

1. **Home Page**: Welcome page with navigation to doors
2. **Signup Door**: Create a new student account
3. **Login Door**: Login with existing credentials
4. **Dashboard**: Student profile and learning stats
5. **Students**: View all registered students

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes and API endpoints
- CORS configuration
- Input validation and sanitization

## 💡 Demo Credentials

For testing purposes, you can create a new account or use the demo functionality built into the system.

## 🛠️ Technologies Used

### Frontend
- React 18 with TypeScript
- React Router DOM
- Axios for API calls
- CSS3 with Glassmorphism design

### Backend
- Node.js with Express
- bcryptjs for password hashing
- jsonwebtoken for JWT auth
- CORS middleware
- File system for JSON storage

## 📱 Features Overview

### 🚪 Signup Door
- Full name, email, password validation
- Real-time form validation
- Password confirmation
- Automatic login after signup

### 🔑 Login Door
- Email and password authentication
- Error handling
- Remember user session
- Redirect to dashboard

### 🎯 Dashboard
- Welcome message with time
- Profile information display
- Learning statistics
- Quick action buttons
- Progress tracking

### 👥 Students Directory
- List all registered students
- Search functionality
- Student profiles
- Join date information

## 🎨 Design Features

- **Glassmorphism UI**: Modern glass-like effects
- **Responsive Design**: Mobile-first approach
- **Smooth Animations**: Hover and transition effects
- **Color Scheme**: Purple gradient with gold accents
- **Typography**: Clean and readable fonts

## 🔧 Development

### Running in Development Mode
```bash
# Backend (Terminal 1)
cd backend && npm run dev

# Frontend (Terminal 2)
cd frontend && npm start
```

### Building for Production
```bash
# Frontend
cd frontend && npm run build
```

## 📦 Deployment

The application can be deployed on:
- **Frontend**: Netlify, Vercel, GitHub Pages
- **Backend**: Render, Railway, Heroku
- **Full-stack**: Docker containers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Created for Code Academy - A secure gatekeeper system for student access.

---

**Note**: This project uses JSON file storage for simplicity. For production use, consider implementing a proper database system like MongoDB or PostgreSQL.