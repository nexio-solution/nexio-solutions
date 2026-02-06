import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = ({ user }) => {
  const features = [
    {
      icon: '📚',
      title: 'Comprehensive Learning',
      description: 'Access expert-curated content covering finance fundamentals, technical analysis, and investment strategies.'
    },
    {
      icon: '⚙️',
      title: 'IT Solutions',
      description: 'Cutting-edge technology solutions to streamline your business operations and drive digital transformation.'
    },
    {
      icon: '💰',
      title: 'Financial Planning',
      description: 'Strategic financial planning services to help you achieve your short-term and long-term financial goals.'
    },
    {
      icon: '📈',
      title: 'Investment Guidance',
      description: 'Expert insights into various investment products and strategies to grow your wealth effectively.'
    }
  ];

  const learningPaths = [
    {
      title: 'Fundamentals',
      slug: 'fundamentals',
      description: 'Master the core concepts of finance and IT',
      icon: '🎯',
      color: '#3b82f6'
    },
    {
      title: 'Technicals',
      slug: 'technicals',
      description: 'Advanced technical analysis and methodologies',
      icon: '📊',
      color: '#8b5cf6'
    },
    {
      title: 'Financial Planning',
      slug: 'financial-planning',
      description: 'Build comprehensive financial strategies',
      icon: '💼',
      color: '#10b981'
    },
    {
      title: 'Investment Products',
      slug: 'investment-products',
      description: 'Understand diverse investment vehicles',
      icon: '💎',
      color: '#f59e0b'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Transform Your Financial & Technology Future
            </h1>
            <p className="hero-subtitle">
              Expert solutions in finance and IT, combined with comprehensive learning resources 
              to empower your success in the digital age.
            </p>
            <div className="hero-buttons">
              <Link to="/learning/fundamentals" className="btn btn-primary">
                Start Learning
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Nexio Solutions</h2>
          <p className="section-subtitle">
            We combine financial expertise with technological innovation to deliver exceptional value
          </p>
          <div className="grid grid-4">
            {features.map((feature, index) => (
              <div key={index} className="feature-card card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="card-title">{feature.title}</h3>
                <p className="card-text">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths Section */}
      <section className="section learning-section">
        <div className="container">
          <h2 className="section-title">Explore Our Learning Paths</h2>
          <p className="section-subtitle">
            Structured courses designed to take you from beginner to expert
          </p>
          <div className="grid grid-2">
            {learningPaths.map((path, index) => (
              <Link 
                key={index} 
                to={`/learning/${path.slug}`} 
                className="learning-card"
                style={{ borderLeftColor: path.color }}
              >
                <div className="learning-icon" style={{ backgroundColor: path.color }}>
                  {path.icon}
                </div>
                <div className="learning-content">
                  <h3 className="learning-title">{path.title}</h3>
                  <p className="learning-description">{path.description}</p>
                  <span className="learning-link">Explore Path →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-text">
              {user 
                ? "Continue your learning journey and track your progress" 
                : "Sign in to access personalized learning and track your progress"
              }
            </p>
            {user ? (
              <Link to="/dashboard" className="btn btn-primary btn-large">
                Go to Dashboard
              </Link>
            ) : (
              <button 
                onClick={() => window.location.href = '/auth/google'} 
                className="btn btn-primary btn-large"
              >
                Sign In with Google
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
