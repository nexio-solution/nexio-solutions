import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">
              <span className="logo-icon">💼</span>
              Nexio Solutions
            </h3>
            <p className="footer-description">
              Empowering your financial and technological future through expert solutions and comprehensive learning resources.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Learning</h4>
            <ul className="footer-links">
              <li><Link to="/learning/fundamentals">Fundamentals</Link></li>
              <li><Link to="/learning/technicals">Technicals</Link></li>
              <li><Link to="/learning/financial-planning">Financial Planning</Link></li>
              <li><Link to="/learning/investment-products">Investment Products</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Contact Info</h4>
            <ul className="footer-contact">
              <li>📧 info@nexiosolutions.com</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>📍 123 Business St, Suite 100</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Nexio Solutions. All rights reserved.</p>
          <div className="footer-social">
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
            <a href="#" aria-label="Twitter">Twitter</a>
            <a href="#" aria-label="Facebook">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
