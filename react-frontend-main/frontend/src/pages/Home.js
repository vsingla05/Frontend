import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="home-container">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            🎓 Welcome to Code Academy
          </h1>
          <p className="hero-subtitle">
            Your gateway to learning programming and building amazing projects
          </p>
          <p className="hero-description">
            Join our community of passionate students and start your coding journey today.
            Our Gatekeeper ensures only registered students can access the learning portal.
          </p>
          
          <div className="hero-buttons">
            <Link to="/signup" className="btn btn-primary">
              🚪 Enter through Signup Door
            </Link>
            <Link to="/login" className="btn btn-secondary">
              🔑 Enter through Login Door
            </Link>
          </div>
        </div>
        
        <div className="hero-features">
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Access</h3>
            <p>Only registered students can enter our learning portal</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Quality Content</h3>
            <p>Learn from carefully curated programming courses</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Community</h3>
            <p>Connect with fellow students and share knowledge</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;