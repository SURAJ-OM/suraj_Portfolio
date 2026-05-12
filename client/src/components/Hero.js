import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <motion.div 
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="hero-title">
          IT Support Officer | Web Developer
        </h1>
        <p className="hero-subtitle">
          Versatile IT professional specializing in Website Management & System Administration
        </p>
        <p className="hero-description">
          Strong track record in website management, user support, and system administration. 
          Experienced in CMS platforms, staff training, and organizing secure data systems. 
          Skilled in troubleshooting, database management, and providing effective technical solutions.
        </p>
        <div className="hero-links">
          <a href="mailto:surajraj20753@gmail.com" className="hero-btn primary">
            Get In Touch
          </a>
          <a href="https://www.linkedin.com/in/suraj-kumar-yadav-037307221/" target="_blank" rel="noopener noreferrer" className="hero-btn secondary">
            LinkedIn
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
