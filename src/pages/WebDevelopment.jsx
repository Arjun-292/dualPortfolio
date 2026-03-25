// src/pages/WebDevelopment.js
import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaPython, FaAws, FaDatabase, FaMobile } from 'react-icons/fa';
import { SiJavascript, SiMongodb, SiPostgresql, SiTypescript } from 'react-icons/si';
import { webProjects, techStack } from '../data/webData';
import '../styles/WebDevelopment.css';

const WebDevelopment = () => {
  return (
    <div className="web-development">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        {/* Hero Section */}
        <section className="web-hero">
          <div className="container">
            <motion.h1
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              Web Development Portfolio
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              Modern, responsive web applications built with cutting-edge technologies
            </motion.p>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="tech-stack">
          <div className="container">
            <h2>Technology Stack</h2>
            <div className="tech-grid">
              {techStack.map((tech, index) => (
                <motion.div
                  key={index}
                  className="tech-item"
                  whileHover={{
                    scale: 1.1,
                    rotate: 5,
                    boxShadow: '0 0 25px #00f7ff, inset 0 0 15px #7c3aed',
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                >
                  <motion.div
                    className="tech-icon"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                  >
                    {tech.icon}
                  </motion.div>
                  <span className="tech-name">{tech.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="web-projects">
          <div className="container">
            <h2>Featured Projects</h2>
            <div className="projects-grid">
              {webProjects.map((project, index) => (
                <motion.div
                  key={index}
                  className="project-card"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  whileHover={{ scale: 1.05, rotate: 1 }}
                >
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                    <div className="project-overlay">
                      <div className="tech-tags">
                        {project.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={techIndex}
                            className="tech-tag"
                            whileHover={{ scale: 1.2, rotate: -5 }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-links">
                      <motion.a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{
                          backgroundColor: '#00f7ff',
                          color: '#0f172a',
                          boxShadow: '0 0 20px #00f7ff',
                        }}
                      >
                        Live Link
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  );
};

export default WebDevelopment;
