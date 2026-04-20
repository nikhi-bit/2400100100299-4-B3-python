import React from 'react';
import { Calendar, ChevronRight } from 'lucide-react';
import './News.css';

const newsItems = [
  {
    id: 1,
    title: 'Transport Notice Odd sem Exam (1st & 2nd yr)- 2023-24',
    date: 'Dec 15, 2023',
    category: 'Notice',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'Scholarship Facility to SC/ST, GENERAL, OBC & Minority Category',
    date: 'Nov 28, 2023',
    category: 'Scholarship',
    image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'Online recruitment drive happening on 10th May',
    date: 'May 05, 2023',
    category: 'Placement',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

const News = () => {
  return (
    <section id="news" className="section section-bg-alt">
      <div className="container">
        <div className="section-header">
          <h2 className="title-underline">Latest News & Events</h2>
          <p>Stay updated with the latest happenings, announcements, and events at our campus.</p>
        </div>

        <div className="news-grid">
          {newsItems.map((item, index) => (
            <article key={item.id} className={`news-card animate-slide-up delay-${(index + 1) * 100}`}>
              <div className="news-image-wrapper">
                <img src={item.image} alt={item.title} className="news-image" />
                <span className="news-category">{item.category}</span>
              </div>
              <div className="news-content">
                <div className="news-meta">
                  <Calendar size={16} />
                  <span>{item.date}</span>
                </div>
                <h3 className="news-title">
                  <a href="#news">{item.title}</a>
                </h3>
                <a href="#news" className="news-read-more">
                  Read More <ChevronRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-5" style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a href="#news" className="btn btn-outline" style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)', display: 'inline-block' }}>
            View All News
          </a>
        </div>
      </div>
    </section>
  );
};

export default News;
