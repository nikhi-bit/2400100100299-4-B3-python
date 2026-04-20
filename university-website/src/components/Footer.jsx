import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section-primary">
      <div className="container">
        <div className="footer-grid">

          <div className="footer-brand">
            <div className="logo-text footer-logo">Global<span className="logo-accent">Uni</span></div>
            <p className="footer-desc">
              Empowering minds, transforming futures. Nurturing tomorrow's leaders through excellence in education, research, and innovation.
            </p>
            <div className="social-links">
              <a href="#home" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#home" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="#home" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#home" aria-label="Linkedin"><Linkedin size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home"><ArrowRight size={14} /> About Us</a></li>
              <li><a href="#courses"><ArrowRight size={14} /> Academics</a></li>
              <li><a href="#admissions"><ArrowRight size={14} /> Admissions</a></li>
              <li><a href="#placements"><ArrowRight size={14} /> Placements</a></li>
              <li><a href="#campus"><ArrowRight size={14} /> Campus Life</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Programs</h4>
            <ul>
              <li><a href="#courses"><ArrowRight size={14} /> B.Tech / M.Tech</a></li>
              <li><a href="#courses"><ArrowRight size={14} /> MBA / BBA</a></li>
              <li><a href="#courses"><ArrowRight size={14} /> B.Pharm / D.Pharm</a></li>
              <li><a href="#courses"><ArrowRight size={14} /> MCA / BCA</a></li>
              <li><a href="#courses"><ArrowRight size={14} /> Diploma Courses</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact Info</h4>
            <ul>
              <li>
                <MapPin size={20} className="contact-icon" />
                <span>Knowledge Park, Educational Hub,<br />City, State - 123456</span>
              </li>
              <li>
                <Phone size={20} className="contact-icon" />
                <span>+91 12345 67890<br />+91 98765 43210</span>
              </li>
              <li>
                <Mail size={20} className="contact-icon" />
                <span>info@university.edu<br />admissions@university.edu</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Global University. All Rights Reserved.</p>
          <div className="bottom-links">
            <a href="#home">Privacy Policy</a>
            <a href="#home">Terms of Service</a>
            <a href="#home">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
