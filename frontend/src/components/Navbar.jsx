import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(10,10,15,0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '0 1.5rem',
        display: 'flex', alignItems: 'center', gap: '2rem',
        height: 56,
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: 28, height: 28,
            background: 'var(--accent)',
            borderRadius: 6,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.8rem',
            color: '#0a0a0f',
            fontWeight: 800,
          }}>JT</div>
          <span style={{ fontSize: '0.95rem', fontWeight: 700, letterSpacing: '-0.01em' }}>
            JobTracker
          </span>
        </Link>

        <div style={{ display: 'flex', gap: '0.25rem', marginLeft: 'auto' }}>
          {[['/', 'Dashboard'], ['/applications', 'Applications']].map(([path, label]) => (
            <Link
              key={path}
              to={path}
              style={{
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius)',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: pathname === path ? 'var(--text)' : 'var(--text-muted)',
                background: pathname === path ? 'var(--bg-elevated)' : 'transparent',
                border: pathname === path ? '1px solid var(--border)' : '1px solid transparent',
                transition: 'all 0.15s',
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
