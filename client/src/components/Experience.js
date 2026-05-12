import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: 'IT Support Officer',
      company: 'Smart Mission Technology Pvt. Ltd',
      location: 'Tinkune, Kathmandu',
      period: 'Nov 2025 - Present',
      responsibilities: [
        'Installed and configured POS software for clients, including environment configuration',
        'Managed and secured company data with proper backup and recovery procedures',
        'Windows OS installation, configuration and troubleshooting',
        'IT security implementation (antivirus, firewall, access control)'
      ]
    },
    {
      title: 'IT Assistant — IT Support',
      company: 'Indus Property Nepal Pvt. Ltd',
      location: 'Imadol, Lalitpur',
      period: 'Feb 2024 - Nov 2025',
      responsibilities: [
        'Installed and configured Windows Server, including roles and features',
        'Provided technical support and conducted staff training for data systems',
        'Managed and administered Active Directory, user accounts, and security groups',
        'Evaluated and implemented suitable IT solutions for business operations'
      ]
    },
    {
      title: 'Web Developer',
      company: 'IT Home Pvt. Ltd',
      location: 'Dillibazzar, Kathmandu',
      period: 'Jun 2023 - Jan 2024',
      responsibilities: [
        'Collaborated with development team to design and develop UI for client websites',
        'Coded and debugged web applications, ensuring high usability and responsiveness',
        'Delivered tailored web solutions for customer accounts'
      ]
    },
    {
      title: 'Salesforce Intern',
      company: 'Salesforce',
      location: 'Remote, India',
      period: '2022',
      responsibilities: [
        'Completed Trailhead modules and Superbadges on Salesforce CRM',
        'Gained hands-on experience in Salesforce developer tasks through guided projects'
      ]
    }
  ];

  return (
    <section id="experience" className="experience">
      <h2 className="section-title">Experience</h2>
      <div className="timeline">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="timeline-item"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <div className="timeline-header">
                <div>
                  <h3>{exp.title}</h3>
                  <h4>{exp.company}</h4>
                  <p className="location">{exp.location}</p>
                </div>
                <span className="period">{exp.period}</span>
              </div>
              <ul className="responsibilities">
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx}>{resp}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
