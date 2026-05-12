import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  const highlights = [
    {
      icon: '🎓',
      title: 'Education',
      description: 'Bachelor of Computer Science and Engineering from JNTU'
    },
    {
      icon: '💼',
      title: 'Experience',
      description: 'IT Support Officer at Smart Mission Technology'
    },
    {
      icon: '🚀',
      title: 'Specialization',
      description: 'IT Support, Web Development, System Administration'
    },
    {
      icon: '🏆',
      title: 'Certifications',
      description: 'Salesforce Virtual Internship, IBM IT Support'
    }
  ];

  return (
    <section id="about" className="about">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <motion.div 
          className="about-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3>IT Professional & Web Developer</h3>
          <p>
            I am a versatile IT professional with a strong track record in website management, user support, and system administration. 
            With a Bachelor's degree in Computer Science and Engineering, I have developed expertise in CMS platforms, content coordination, and staff training.
          </p>
          <p>
            My experience includes organizing secure and efficient data systems to support business operations. 
            I am highly skilled in troubleshooting, database management, and providing effective technical solutions to complex IT challenges.
          </p>
          <p>
            Currently serving as an IT Support Officer at Smart Mission Technology Pvt. Ltd in Kathmandu, where I manage 
            critical IT infrastructure and provide technical support to ensure smooth business operations.
          </p>
        </motion.div>

        <motion.div 
          className="about-highlights"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {highlights.map((item, index) => (
            <div key={index} className="highlight-item">
              <div className="highlight-icon">{item.icon}</div>
              <div className="highlight-text">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
