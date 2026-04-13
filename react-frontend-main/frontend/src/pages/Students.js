import React, { useState, useEffect } from 'react';
import { authService } from '../services/api';
import './StudentsStyles.css';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await authService.getStudents();
        if (response.success) {
          setStudents(response.students);
        } else {
          setError('Failed to load students');
        }
      } catch (error) {
        setError('Failed to load students');
        console.error('Students fetch error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const filteredStudents = students.filter(student =>
    student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="students-container">
        <div className="loading">Loading students...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="students-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="students-container">
      <div className="students-header">
        <h1>👥 Code Academy Students</h1>
        <p>Meet your fellow students in the learning community</p>
      </div>

      <div className="search-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search students by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <div className="search-icon">🔍</div>
        </div>
      </div>

      <div className="students-stats">
        <div className="stat-item">
          <span className="stat-number">{students.length}</span>
          <span className="stat-label">Total Students</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{filteredStudents.length}</span>
          <span className="stat-label">Showing</span>
        </div>
      </div>

      <div className="students-grid">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <div key={student.id} className="student-card">
              <div className="student-avatar">
                {student.fullName.charAt(0).toUpperCase()}
              </div>
              <div className="student-info">
                <h3 className="student-name">{student.fullName}</h3>
                <p className="student-email">{student.email}</p>
                {student.createdAt && (
                  <span className="student-joined">
                    Joined {new Date(student.createdAt).toLocaleDateString()}
                  </span>
                )}
              </div>
              <div className="student-status">
                <span className="status-badge active">Active</span>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <div className="no-results-icon">👥</div>
            <h3>No students found</h3>
            <p>
              {searchTerm 
                ? `No students match "${searchTerm}"`
                : 'No students have joined yet'
              }
            </p>
          </div>
        )}
      </div>

      {filteredStudents.length > 0 && (
        <div className="students-footer">
          <p>
            Showing {filteredStudents.length} of {students.length} students
          </p>
        </div>
      )}
    </div>
  );
};

export default Students;