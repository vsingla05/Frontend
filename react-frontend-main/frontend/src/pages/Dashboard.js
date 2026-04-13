import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { authService } from '../services/api';
import './DashboardStyles.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await authService.getProfile();
        if (response.success) {
          setProfile(response.user);
        } else {
          setError('Failed to load profile');
        }
      } catch (error) {
        setError('Failed to load profile');
        console.error('Profile fetch error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (isLoading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading your profile...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>🎓 Welcome to Your Dashboard</h1>
        <p>You have successfully entered the Code Academy portal!</p>
      </div>

      <div className="dashboard-content">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user?.fullName?.charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <h2>{profile?.fullName || user?.fullName}</h2>
              <p>{profile?.email || user?.email}</p>
              {profile?.createdAt && (
                <span className="join-date">
                  Member since {new Date(profile.createdAt).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-content">
              <h3>Courses Available</h3>
              <p className="stat-number">25+</p>
              <span className="stat-description">Programming courses to explore</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🏆</div>
            <div className="stat-content">
              <h3>Your Progress</h3>
              <p className="stat-number">0%</p>
              <span className="stat-description">Start your first course!</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3>Community</h3>
              <p className="stat-number">500+</p>
              <span className="stat-description">Active students learning</span>
            </div>
          </div>
        </div>

        <div className="quick-actions">
          <h3>Quick Actions</h3>
          <div className="action-buttons">
            <div className="action-card">
              <div className="action-icon">🚀</div>
              <h4>Start Learning</h4>
              <p>Begin your coding journey with our beginner-friendly courses</p>
              <button className="action-button">Browse Courses</button>
            </div>

            <div className="action-card">
              <div className="action-icon">💬</div>
              <h4>Join Community</h4>
              <p>Connect with fellow students and share your progress</p>
              <button className="action-button">Join Discussion</button>
            </div>

            <div className="action-card">
              <div className="action-icon">📖</div>
              <h4>Resources</h4>
              <p>Access documentation, tutorials, and coding challenges</p>
              <button className="action-button">View Resources</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;