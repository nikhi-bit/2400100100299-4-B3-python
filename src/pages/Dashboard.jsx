import { useState } from "react";

const initialCourses = [
  { id: 1, title: "Advanced React Patterns", progress: 75 },
  { id: 2, title: "Python for Data Science", progress: 30 },
  { id: 3, title: "UI/UX Design Fundamentals", progress: 100 }
];

export default function Dashboard() {
  const [courses, setCourses] = useState(initialCourses);
  const [search, setSearch] = useState("");
  const [newC, setNewC] = useState("");

  const filtered = courses.filter(c => c.title.toLowerCase().includes(search.toLowerCase()));

  const handleAdd = () => {
    if(!newC.trim()) return;
    setCourses([...courses, { id: Date.now(), title: newC, progress: 0 }]);
    setNewC("");
  };

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <h2>My Dashboard</h2>
        <div style={{ display: 'flex', gap: '16px', flex: '1', maxWidth: '500px' }}>
          <input 
            placeholder="Search my courses..." 
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            style={{ margin: 0 }}
          />
        </div>
      </div>

      <div className="glass" style={{ marginBottom: '32px', display: 'flex', gap: '16px' }}>
        <input 
          placeholder="Enroll in a new course name..." 
          value={newC} 
          onChange={(e)=>setNewC(e.target.value)} 
          style={{ margin: 0, flex: 1 }}
        />
        <button className="btn" onClick={handleAdd}>Enroll</button>
      </div>

      <div className="cards">
        {filtered.map(c => (
          <div key={c.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.25rem' }}>{c.title}</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: '0' }}>
                {c.progress === 100 ? "Completed" : "In Progress"}
              </p>
            </div>
            <div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${c.progress}%`, height: '100%', background: 'var(--accent)', transition: 'width 0.5s' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <span>{c.progress}%</span>
                {c.progress < 100 && <span style={{ cursor: 'pointer', color: 'var(--accent)' }}>Continue &rarr;</span>}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>No courses found.</p>
        )}
      </div>
    </div>
  );
}