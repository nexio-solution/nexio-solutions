import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './LearningContent.css';

const LearningContent = ({ user }) => {
  const { contentSlug } = useParams();
  const [content, setContent] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchContent();
  }, [contentSlug]);

  const fetchContent = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/learning/content/${contentSlug}`);
      if (response.data.success) {
        setContent(response.data.content);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load content');
    } finally {
      setLoading(false);
    }
  };

  const markAsComplete = async () => {
    if (!user) {
      alert('Please sign in to track your progress');
      return;
    }

    try {
      await axios.post('/api/learning/progress', {
        content_id: content.id,
        status: 'completed',
        progress_percentage: 100
      }, { withCredentials: true });
      
      setProgress(100);
      alert('Congratulations! You\'ve completed this module.');
    } catch (err) {
      console.error('Error updating progress:', err);
      alert('Failed to update progress. Please try again.');
    }
  };

  const getDifficultyClass = (level) => {
    switch(level) {
      case 'beginner': return 'badge-beginner';
      case 'intermediate': return 'badge-intermediate';
      case 'advanced': return 'badge-advanced';
      default: return 'badge-beginner';
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading content...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error</h2>
        <p>{error}</p>
        <Link to="/" className="btn btn-primary">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="learning-content-page">
      <div className="container">
        <div className="content-navigation">
          <Link to={`/learning/${content.category_slug}`} className="back-link">
            ← Back to {content.category_name}
          </Link>
        </div>

        <article className="content-article">
          <header className="content-article-header">
            <div className="content-meta-info">
              <span className={`badge ${getDifficultyClass(content.difficulty_level)}`}>
                {content.difficulty_level}
              </span>
              {content.duration_minutes && (
                <span className="duration">🕐 {content.duration_minutes} minutes</span>
              )}
            </div>
            <h1 className="content-title">{content.title}</h1>
            {content.description && (
              <p className="content-description">{content.description}</p>
            )}
          </header>

          <div className="content-body">
            <div className="content-text">
              {content.content.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <footer className="content-footer">
            {user ? (
              <button 
                onClick={markAsComplete} 
                className="btn btn-primary btn-large"
                disabled={progress === 100}
              >
                {progress === 100 ? '✓ Completed' : 'Mark as Complete'}
              </button>
            ) : (
              <div className="signin-prompt">
                <p>Sign in to track your progress</p>
                <button 
                  onClick={() => window.location.href = '/auth/google'} 
                  className="btn btn-primary"
                >
                  Sign In with Google
                </button>
              </div>
            )}
          </footer>
        </article>
      </div>
    </div>
  );
};

export default LearningContent;
