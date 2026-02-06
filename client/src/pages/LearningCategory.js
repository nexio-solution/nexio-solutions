import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './LearningCategory.css';

const LearningCategory = ({ user }) => {
  const { categorySlug } = useParams();
  const [category, setCategory] = useState(null);
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCategoryContent();
  }, [categorySlug]);

  const fetchCategoryContent = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/learning/category/${categorySlug}`);
      if (response.data.success) {
        setCategory(response.data.category);
        setContent(response.data.content);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load content');
    } finally {
      setLoading(false);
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
    <div className="learning-category-page">
      <section className="category-hero">
        <div className="container">
          <h1 className="section-title">{category?.name}</h1>
          <p className="section-subtitle">{category?.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {content.length === 0 ? (
            <div className="no-content">
              <p>No content available in this category yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-2">
              {content.map((item) => (
                <Link 
                  key={item.id} 
                  to={`/content/${item.slug}`} 
                  className="content-card card"
                >
                  <div className="content-header">
                    <h3 className="card-title">{item.title}</h3>
                    <span className={`badge ${getDifficultyClass(item.difficulty_level)}`}>
                      {item.difficulty_level}
                    </span>
                  </div>
                  <p className="card-text">{item.description}</p>
                  <div className="content-meta">
                    {item.duration_minutes && (
                      <span className="duration">
                        🕐 {item.duration_minutes} minutes
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default LearningCategory;
