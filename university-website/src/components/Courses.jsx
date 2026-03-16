import React from 'react';
import { BookOpen, Monitor, Cpu, FlaskConical, Briefcase, Calculator, HeartPulse, Building2, Leaf } from 'lucide-react';
import './Courses.css';

const courses = [
  { id: 1, title: 'B.Tech Computer Science', icon: <Monitor size={32} />, category: 'Engineering' },
  { id: 2, title: 'B.Tech Electronics', icon: <Cpu size={32} />, category: 'Engineering' },
  { id: 3, title: 'B.Tech Civil', icon: <Building2 size={32} />, category: 'Engineering' },
  { id: 4, title: 'Master of Business Administration', icon: <Briefcase size={32} />, category: 'Management' },
  { id: 5, title: 'Bachelor of Business Admin', icon: <Calculator size={32} />, category: 'Management' },
  { id: 6, title: 'Bachelor of Pharmacy', icon: <FlaskConical size={32} />, category: 'Pharmacy' },
  { id: 7, title: 'Diploma in Pharmacy', icon: <HeartPulse size={32} />, category: 'Pharmacy' },
  { id: 8, title: 'Bachelor of Computer Applications', icon: <BookOpen size={32} />, category: 'Computer Applications' },
  { id: 9, title: 'B.Sc Agriculture', icon: <Leaf size={32} />, category: 'Science' },
];

const Courses = () => {
  return (
    <section id="courses" className="section section-bg-alt">
      <div className="container">
        <div className="section-header">
          <h2 className="title-underline">Find the Course That Fits You</h2>
          <p>Browse our extensive range of undergraduate and postgraduate programs tailored to match your interests and career goals.</p>
        </div>

        <div className="courses-grid">
          {courses.map((course, index) => (
            <div
              key={course.id}
              className={`course-card animate-slide-up delay-${(index % 3 + 1) * 100}`}
            >
              <div className="course-icon">
                {course.icon}
              </div>
              <div className="course-content">
                <span className="course-category">{course.category}</span>
                <h3 className="course-title">{course.title}</h3>
                <a href="#admissions" className="course-link">
                  View Details
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="courses-action">
          <a href="#courses" className="btn btn-primary" style={{ display: 'inline-block' }}>View All Programs</a>
        </div>
      </div>
    </section>
  );
};

export default Courses;
