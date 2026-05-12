import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: '💻',
      skills: ['Java', 'HTML', 'CSS', 'JavaScript', 'ReactJS']
    },
    {
      title: 'Networking & OS',
      icon: '🌐',
      skills: ['TCP/IP', 'DNS', 'DHCP', 'VPN', 'Windows Server', 'Active Directory', 'Linux']
    },
    {
      title: 'Databases & CMS',
      icon: '🗄️',
      skills: ['SQL', 'PostgreSQL', 'WordPress', 'Social Media Management']
    },
    {
      title: 'Tools & Productivity',
      icon: '🛠️',
      skills: ['Git', 'Jira', 'MS Office', 'Backup Configuration']
    }
  ];

  return (
    <section id="skills" className="skills">
      <h2 className="section-title">Technical Skills</h2>
      <div className="skills-container">
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            className="skill-category"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <h3>
              <span className="skill-icon">{category.icon}</span>
              {category.title}
            </h3>
            {category.skills ? (
              <div className="skills-grid">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="skill-item">
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="tools-list">
                {category.tools.map((tool, idx) => (
                  <span key={idx} className="tool-badge">{tool}</span>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
