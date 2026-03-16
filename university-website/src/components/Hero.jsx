import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      
      {/* Fallback image if video fails or is loading */}
      <div 
        className="hero-bg-image" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
      ></div>

      <div className="container hero-content">
        <div className="hero-tagline animate-slide-up delay-100">
          <span className="badge">Admissions Open 2024-25</span>
        </div>
        
        <h1 className="hero-title animate-slide-up delay-200">
          Nurturing Tomorrow's <br/>
          <span className="text-accent">Global Leaders</span>
        </h1>
        
        <p className="hero-subtitle animate-slide-up delay-300">
          Join a distinguished community of scholars at a top-ranked institution recognized for academic excellence, innovation, and global impact.
        </p>
        
        <div className="hero-actions animate-slide-up delay-400">
          <a href="#courses" className="btn btn-primary btn-lg">Explore Programs</a>
          <a href="#admissions" className="btn btn-outline btn-lg">Apply Now</a>
        </div>
      </div>
      
      <div className="hero-stats">
        <div className="container">
          <div className="stats-bar glass glass-dark animate-slide-up delay-500">
            <div className="stat-item">
              <span className="stat-value">Top 10</span>
              <span className="stat-label">Engineering Colleges</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-value">1,500+</span>
              <span className="stat-label">Placements Annually</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-value">57.6 LPA</span>
              <span className="stat-label">Highest Package</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
