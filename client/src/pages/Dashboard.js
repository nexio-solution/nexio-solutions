import React, { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = ({ user }) => {
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchProgress();
    }
  }, [user]);

  const fetchProgress = async () => {
    try {
      const response = await axios.get('/api/learning/progress', { withCredentials: true });
      if (response.data.success) {
        setProgress(response.data.progress);
      }
    } catch (err) {
      console.error('Error fetching progress:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <Navigate to="/" replace />;
  }

  const completedCount = progress.filter(p => p.status === 'completed').length;
  const inProgressCount = progress.filter(p => p.status === 'in_progress').length;

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Welcome back, {user.name}!</h1>
            <p className="dashboard-subtitle">Track your learning progress and continue where you left off</p>
          </div>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-info">
              <div className="stat-number">{progress.length}</div>
              <div className="stat-label">Total Courses</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✓</div>
            <div className="stat-info">
              <div className="stat-number">{completedCount}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <div className="stat-number">{inProgressCount}</div>
              <div className="stat-label">In Progress</div>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Loading your progress...</p>
            </div>
          ) : progress.length === 0 ? (
            <div className="empty-state">
              <h2>Start Your Learning Journey</h2>
              <p>You haven't started any courses yet. Explore our learning paths to get started!</p>
              <Link to="/learning/fundamentals" className="btn btn-primary">
                Browse Courses
              </Link>
            </div>
          ) : (
            <>
              <h2 className="section-title">Your Courses</h2>
              <div className="progress-grid">
                {progress.map((item) => (
                  <div key={item.id} className="progress-card card">
                    <div className="progress-header">
                      <span className="category-badge">{item.category_name}</span>
                      <span className={`status-badge status-${item.status}`}>
                        {item.status.replace('_', ' ')}
                      </span>
                    </div>
                    <h3 className="progress-title">{item.title}</h3>
                    <div className="progress-bar-container">
                      <div 
                        className="progress-bar" 
                        style={{ width: `${item.progress_percentage}%` }}
                      ></div>
                    </div>
                    <div className="progress-footer">
                      <span className="progress-percentage">{item.progress_percentage}%</span>
                      <Link to={`/content/${item.slug}`} className="continue-link">
                        {item.status === 'completed' ? 'Review' : 'Continue'} →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
