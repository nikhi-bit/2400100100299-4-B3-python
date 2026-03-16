import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="contact-info">
            <a href="tel:+911234567890"><Phone size={14} /> +91 12345 67890</a>
            <a href="mailto:info@university.edu"><Mail size={14} /> info@university.edu</a>
          </div>
          <div className="quick-links">
            <a href="#home">Alumni</a>
            <a href="#home">Career</a>
            <a href="#home">Student Portal</a>
          </div>
        </div>
      </div>

      <header className={`navbar ${isScrolled ? 'scrolled glass' : ''}`}>
        <div className="container navbar-inner">
          <div className="logo">
            <a href="/">
              <span className="logo-text">Global<span className="logo-accent">Uni</span></span>
            </a>
          </div>

          <nav className="desktop-menu">
            <ul>
              <li><a href="#home">Home</a></li>
              <li className="dropdown">
                <a href="#courses">Academics <ChevronDown size={14} /></a>
                <ul className="dropdown-menu">
                  <li><a href="#courses">Engineering</a></li>
                  <li><a href="#courses">Management</a></li>
                  <li><a href="#courses">Pharmacy</a></li>
                  <li><a href="#courses">Computer Applications</a></li>
                </ul>
              </li>
              <li><a href="#admissions">Admissions</a></li>
              <li><a href="#placements">Placements</a></li>
              <li><a href="#campus">Campus Life</a></li>
              <li><a href="#news">News & Events</a></li>
            </ul>
          </nav>

          <div className="nav-actions">
            <a href="#admissions" className="btn btn-primary nav-btn">Apply Now</a>
            <button className="mobile-toggle" onClick={toggleMobileMenu}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <ul>
            <li><a href="#home" onClick={toggleMobileMenu}>Home</a></li>
            <li><a href="#courses" onClick={toggleMobileMenu}>Academics</a></li>
            <li><a href="#admissions" onClick={toggleMobileMenu}>Admissions</a></li>
            <li><a href="#placements" onClick={toggleMobileMenu}>Placements</a></li>
            <li><a href="#campus" onClick={toggleMobileMenu}>Campus Life</a></li>
            <li><a href="#news" onClick={toggleMobileMenu}>News & Events</a></li>
          </ul>
        </div>
      </header>
    </>
  );
};

export default Navbar;
