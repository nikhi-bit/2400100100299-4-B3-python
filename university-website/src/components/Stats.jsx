import React, { useState, useEffect, useRef } from 'react';
import { Trophy, Users, GraduationCap, Building } from 'lucide-react';
import './Stats.css';

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entries[0].target);
        }
      },
      { threshold: 0.2 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) observer.unobserve(statsRef.current);
    };
  }, []);

  return (
    <section id="placements" className="section" ref={statsRef}>
      <div className="container">
        <div className="stats-layout">
          <div className="stats-content">
            <h2 className="title-underline text-left">Top Companies Hiring Our Talent</h2>
            <p className="stats-desc">
              Our comprehensive placement program ensures that students are industry-ready. We have strong tie-ups with top multinationals who regularly recruit our brightest minds.
            </p>
            
            <ul className="stats-features">
              <li><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--secondary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Dedicated Placement Cell</li>
              <li><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--secondary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Pre-placement Training</li>
              <li><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--secondary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Industry Expert Workshops</li>
              <li><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--secondary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Global Internship Opportunities</li>
            </ul>

            <button className="btn btn-primary mt-4">View Placement Report</button>
          </div>
          
          <div className="stats-visual">
            <div className={`stats-box stats-box-1 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
              <div className="stats-icon"><Building size={32} /></div>
              <h3>{isVisible ? '700+' : '0'}</h3>
              <p>Total Companies Visited</p>
            </div>
            
            <div className={`stats-box stats-box-2 ${isVisible ? 'animate-fade-in delay-200' : 'opacity-0'}`}>
              <div className="stats-icon"><Users size={32} /></div>
              <h3>{isVisible ? '15,000+' : '0'}</h3>
              <p>Alumni Globally</p>
            </div>
            
            <div className={`stats-box stats-box-3 ${isVisible ? 'animate-fade-in delay-400' : 'opacity-0'}`}>
              <div className="stats-icon"><Trophy size={32} /></div>
              <h3>{isVisible ? '57.6' : '0'} LPA</h3>
              <p>Highest Package</p>
            </div>
            
            <div className={`stats-box stats-box-4 ${isVisible ? 'animate-fade-in delay-600' : 'opacity-0'}`}>
              <div className="stats-icon"><GraduationCap size={32} /></div>
              <h3>{isVisible ? '10' : '0'} LPA*</h3>
              <p>Average Package</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
