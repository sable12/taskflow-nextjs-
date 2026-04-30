// app/dashboard/layout.tsx
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex' }}>
      <aside style={{
        width: '200px',
        background: '#f0f0f0',
        padding: '1rem',
        borderRight: '1px solid #ccc'
      }}>
        <h3>Navigation</h3>
        <ul>
          <li><a href="/dashboard">Dashboard</a></li>
          <li><a href="/projects">Projets</a></li>
        </ul>
      </aside>
      <main style={{ flex: 1, padding: '1rem' }}>
        {children}
      </main>
    </div>
  );
}