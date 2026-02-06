import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1 className="section-title">About Nexio Solutions</h1>
          <p className="section-subtitle">
            Bridging the gap between finance and technology to empower your success
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Our Mission</h2>
              <p>
                At Nexio Solutions, we believe that the future belongs to those who understand both 
                finance and technology. Our mission is to provide comprehensive education and 
                expert solutions that empower individuals and businesses to thrive in the digital economy.
              </p>
              
              <h2>What We Do</h2>
              <p>
                We offer a unique blend of financial expertise and technological innovation. Our 
                services include:
              </p>
              <ul>
                <li>Comprehensive learning programs in finance and IT</li>
                <li>Financial planning and investment advisory</li>
                <li>IT solutions and digital transformation consulting</li>
                <li>Technical analysis and market research</li>
              </ul>

              <h2>Our Values</h2>
              <p>
                We are committed to excellence, integrity, and continuous learning. Our team of 
                experts brings decades of combined experience in finance, technology, and education 
                to help you achieve your goals.
              </p>
            </div>

            <div className="about-stats">
              <div className="stat-card">
                <div className="stat-number">10+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">5000+</div>
                <div className="stat-label">Students Trained</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">100+</div>
                <div className="stat-label">Courses Available</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">98%</div>
                <div className="stat-label">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
