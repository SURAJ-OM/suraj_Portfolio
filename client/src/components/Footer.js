import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Suraj Kumar Yadav</h3>
          <p>IT Support Officer | Web Developer</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Connect</h4>
          <div className="social-links">
            <a href="https://www.linkedin.com/in/suraj-kumar-yadav-037307221/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="mailto:surajraj20753@gmail.com">
              Email
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Suraj Kumar Yadav. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
