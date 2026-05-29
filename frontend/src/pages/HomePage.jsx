import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApplications } from '../hooks/useApplications'
import StatusBadge from '../components/StatusBadge'
import Modal from '../components/Modal'
import ApplicationForm from '../components/ApplicationForm'
import { STATUS_CONFIG, formatDate } from '../utils/statusConfig'

const STAT_ORDER = ['applied', 'phone_screen', 'interview', 'offer', 'rejected']

export default function HomePage() {
  const { applications, stats, loading, create, error } = useApplications()
  const [showAdd, setShowAdd] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleCreate = async (data) => {
    setSubmitting(true)
    try {
      await create(data)
      setShowAdd(false)
    } finally {
      setSubmitting(false)
    }
  }

  const recent = applications.slice(0, 5)

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.35rem' }}>
            Dashboard
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontFamily: 'var(--font-mono)' }}>
            {stats.total || 0} applications tracked
          </p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          style={{
            padding: '0.6rem 1.25rem',
            background: 'var(--accent)',
            border: 'none',
            borderRadius: 'var(--radius)',
            color: '#0a0a0f',
            fontWeight: 700,
            fontSize: '0.875rem',
            display: 'flex', alignItems: 'center', gap: '0.4rem',
            transition: 'opacity 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          + Add Application
        </button>
      </div>

      {/* Stat Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
        gap: '0.75rem',
        marginBottom: '2rem',
      }}>
        {STAT_ORDER.map(status => {
          const cfg = STATUS_CONFIG[status]
          const count = stats[status] || 0
          return (
            <div key={status} className="fade-in" style={{
              background: 'var(--bg-card)',
              border: `1px solid var(--border)`,
              borderRadius: 'var(--radius-lg)',
              padding: '1.25rem',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                background: cfg.color,
                opacity: 0.6,
              }} />
              <div style={{
                fontSize: '2rem', fontWeight: 800,
                color: cfg.color,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                marginBottom: '0.4rem',
              }}>
                {count}
              </div>
              <div style={{
                fontSize: '0.72rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}>
                {cfg.label}
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Applications */}
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
      }}>
        <div style={{
          padding: '1.1rem 1.5rem',
          borderBottom: '1px solid var(--border)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <h2 style={{ fontSize: '0.9rem', fontWeight: 700 }}>Recent Activity</h2>
          <Link to="/applications" style={{
            fontSize: '0.75rem',
            fontFamily: 'var(--font-mono)',
            color: 'var(--accent)',
            letterSpacing: '0.04em',
          }}>
            View all →
          </Link>
        </div>

        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.875rem' }}>
            Loading...
          </div>
        ) : error ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--red)', fontSize: '0.875rem' }}>
            Failed to load: {error}
          </div>
        ) : recent.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>📋</div>
            <p style={{ fontSize: '0.875rem' }}>No applications yet. Add your first one!</p>
          </div>
        ) : (
          <div>
            {recent.map((app, i) => (
              <Link
                key={app.id}
                to={`/applications/${app.id}`}
                className="fade-in"
                style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  padding: '0.9rem 1.5rem',
                  borderBottom: i < recent.length - 1 ? '1px solid var(--border)' : 'none',
                  transition: 'background 0.15s',
                  animationDelay: `${i * 0.05}s`,
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-elevated)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)',
                  flexShrink: 0,
                }}>
                  {app.company.charAt(0).toUpperCase()}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.15rem' }}>
                    {app.company}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {app.role}
                  </div>
                </div>
                <StatusBadge status={app.status} size="sm" />
                {app.applied_date && (
                  <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', flexShrink: 0 }}>
                    {formatDate(app.applied_date)}
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="New Application">
        <ApplicationForm
          onSubmit={handleCreate}
          onCancel={() => setShowAdd(false)}
          submitting={submitting}
        />
      </Modal>
    </div>
  )
}
