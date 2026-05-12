import React from 'react';
import { motion } from 'framer-motion';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Online Education Platform with Chatbot',
      year: '2025',
      tech: ['MERN Stack', 'AI Chatbot'],
      description: 'Developed a full-stack e-learning platform using MERN. Integrated AI-based chatbot for student assistance. Implemented secure authentication and role-based access control.',
      highlights: ['Full-stack development', 'AI integration', 'User authentication']
    },
    {
      title: 'Messaging Application',
      year: '2024',
      tech: ['Kotlin', 'Android'],
      description: 'Built an Android messaging application using Kotlin. Implemented authentication and real-time messaging. Designed intuitive UI with Material Design concepts.',
      highlights: ['Android development', 'Real-time messaging', 'Material Design']
    },
    {
      title: 'Vehicle Rental System',
      year: '2024',
      tech: ['HTML', 'CSS', 'JS', 'PHP', 'MySQL'],
      description: 'Developed a complete vehicle rental management system. Implemented booking, pricing, and admin management modules. Used PHP and MySQL for backend operations.',
      highlights: ['Full CRUD operations', 'Admin panel', 'Booking system']
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="project-header">
              <h3>{project.title}</h3>
              <span className="project-year">{project.year}</span>
            </div>
            <div className="project-tech">
              {project.tech.map((tech, idx) => (
                <span key={idx} className="tech-tag">{tech}</span>
              ))}
            </div>
            <p className="project-description">{project.description}</p>
            <div className="project-highlights">
              {project.highlights.map((highlight, idx) => (
                <span key={idx} className="highlight-badge">✓ {highlight}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
