export default function Profile() {
  return (
    <div className="page-centered">
      <div className="glass" style={{ width: '100%', maxWidth: '600px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '32px' }}>
          <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--accent-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 'bold' }}>
            JD
          </div>
          <div>
            <h2 style={{ marginBottom: '4px' }}>John Doe</h2>
            <p style={{ margin: 0 }}>student@eduai.com</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '2rem', color: 'var(--accent)' }}>3</h3>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>Active Courses</p>
          </div>
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '2rem', color: 'var(--accent)' }}>12</h3>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>Certificates</p>
          </div>
        </div>

        <button className="btn btn-outline" style={{ width: '100%' }}>Edit Profile</button>
      </div>
    </div>
  );
}