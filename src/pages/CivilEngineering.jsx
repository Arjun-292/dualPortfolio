import React from "react";
import { motion } from "framer-motion";
import {
  FaBuilding,
  FaHome,
  FaRoad,
  FaRulerCombined,
  FaHardHat,
  FaUsers,
} from "react-icons/fa";
import { civilServices, civilProjects, civilStats } from "../data/civilData";
import "../styles/CivilEngineering.css";

const CivilEngineering = () => {
  return (
    <div className="civil-engineering">
      {/* Hero Section */}
      <section className="civil-hero">
        <motion.div
          className="container"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>Civil Engineering Services</h1>
          <p>
            Innovative and sustainable engineering solutions for residential,
            commercial, and infrastructure projects
          </p>
        </motion.div>
      </section>
      <div className="hero-background">
        <div className="grid-lines"></div>
        <div className="floating-circle circle1"></div>
        <div className="floating-circle circle2"></div>
        <div className="floating-circle circle3"></div>
      </div>
      <div className="floating-icons">
        <FaBuilding className="floating-icon icon1" />
        <FaRulerCombined className="floating-icon icon2" />
        <FaHardHat className="floating-icon icon3" />
        <FaRoad className="floating-icon icon4" />
      </div>

      {/* Stats */}
      <section className="civil-stats">
        <div className="container">
          <div className="stats-grid">
            {civilStats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-item"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <div className="stat-number">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="civil-services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            {civilServices.map((service, index) => (
              <motion.div
                key={index}
                className="service-item"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px #93c5fd" }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="civil-projects">
        <div className="container">
          <h2>Featured Projects</h2>
          <div className="projects-grid">
            {civilProjects.map((project, index) => (
              <motion.div
                key={index}
                className="project-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                whileHover={{ scale: 1.03 }}
              >
                <img src={project.image} alt={project.title} />
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <span className="project-type">{project.type}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CivilEngineering;
