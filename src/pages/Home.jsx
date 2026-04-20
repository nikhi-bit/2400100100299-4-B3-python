import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page">
      <div style={{ textAlign: 'center', padding: '60px 0', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '24px' }}>
          Master the Future with <br/><span className="gradient-text">EduAI</span>
        </h1>
        <p style={{ fontSize: '1.25rem', marginBottom: '40px' }}>
          The next-generation AI-powered education platform designed to adapt to your learning style.
        </p>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <Link to="/dashboard" className="btn" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>Explore Courses</Link>
          <Link to="/login" className="btn btn-outline" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>Sign In</Link>
        </div>
      </div>

      <div style={{ marginTop: '40px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '40px' }}>Popular Pathways</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {[
            { title: "Full-Stack Web Dev", desc: "Master modern web technologies including React & Node.", icon: "🌐" },
            { title: "Machine Learning", desc: "Build intelligent systems with Python & TensorFlow.", icon: "🧠" },
            { title: "Data Science", desc: "Analyze and visualize complex data structures.", icon: "📊" }
          ].map((course, i) => (
            <div key={i} className="glass" style={{ transition: 'transform 0.3s', cursor: 'pointer' }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{course.icon}</div>
              <h3>{course.title}</h3>
              <p>{course.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}