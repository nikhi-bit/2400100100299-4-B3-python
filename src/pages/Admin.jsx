export default function Admin() {
  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h2>Admin Overview</h2>
        <button className="btn">Generate Report</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        {[
           { label: "Total Students", value: "1,248" },
           { label: "Active Courses", value: "45" },
           { label: "Platform Revenue", value: "$45,200" }
        ].map((stat, i) => (
          <div key={i} className="glass" style={{ padding: '24px', textAlign: 'center' }}>
            <p style={{ margin: 0, fontSize: '1.1rem' }}>{stat.label}</p>
            <h3 style={{ margin: '8px 0 0', fontSize: '2.5rem', color: 'var(--accent)' }}>{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="glass">
        <h3 style={{ marginBottom: '24px' }}>Recent Signups</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--panel-border)' }}>
                <th style={{ padding: '12px' }}>Name</th>
                <th style={{ padding: '12px' }}>Email</th>
                <th style={{ padding: '12px' }}>Date</th>
                <th style={{ padding: '12px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Alice Smith", email: "alice@example.com", date: "Oct 24, 2023", stat: "Active" },
                { name: "Bob Johnson", email: "bob@test.com", date: "Oct 23, 2023", stat: "Pending" },
                { name: "Charlie Brown", email: "cbrown@domain.com", date: "Oct 22, 2023", stat: "Active" }
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '12px' }}>{row.name}</td>
                  <td style={{ padding: '12px' }}>{row.email}</td>
                  <td style={{ padding: '12px', color: 'var(--text-muted)' }}>{row.date}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', background: row.stat === 'Active' ? 'rgba(34,197,94,0.2)' : 'rgba(234,179,8,0.2)', color: row.stat === 'Active' ? '#4ade80' : '#facc15' }}>
                      {row.stat}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}