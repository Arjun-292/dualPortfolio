// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaHardHat, FaCode, FaUsers, FaProjectDiagram, FaStar } from 'react-icons/fa';
import { stats, testimonials } from '../data/homeData';
import '../styles/Home.css';
import TypewriterText from '../components/TypewriterText';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Arjun Sagar K V</h1>
          {/* <h2>Professional Civil Engineer & Full-Stack Developer</h2> */}
          <TypewriterText 
                texts={[
                  "Professional Civil Engineer & Full-Stack Developer",
                  "Bridging Physical Infrastructure with Digital Innovation",
                  "Engineering Excellence Meets Cutting-Edge Technology"
                ]} 
              />
          <div className="hero-buttons">
            <Link to="/civil-engineering" className="btn btn-primary">
              <FaHardHat /> Civil Engineering
            </Link>
            <Link to="/web-development" className="btn btn-secondary">
              <FaCode /> Web Development
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="services-overview">
        <div className="container">
          <h2>Dual Expertise</h2>
          <div className="services-grid">
            <div className="service-card civil-card">
              <FaHardHat className="service-icon" />
              <h3>Civil Engineering</h3>
              <ul>
                <li>Construction Management</li>
                <li>Structural Design</li>
                <li>Project Planning</li>
                <li>Site Development</li>
              </ul>
              <Link to="/civil-engineering" className="btn btn-outline">
                View Projects
              </Link>
            </div>

            <div className="service-card web-card">
              <FaCode className="service-icon" />
              <h3>Web Development</h3>
              <ul>
                <li>Full-Stack Development</li>
                <li>Responsive Design</li>
                <li>E-commerce Solutions</li>
                <li>Web Applications</li>
              </ul>
              <Link to="/web-development" className="btn btn-outline">
                View Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2>Client Testimonials</h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-content">
                  <p>"{testimonial.text}"</p>
                </div>
                <div className="testimonial-author">
                  <div className="stars">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="star" />
                    ))}
                  </div>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.company}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;