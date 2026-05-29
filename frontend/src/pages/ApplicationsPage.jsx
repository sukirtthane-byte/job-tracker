import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApplications } from '../hooks/useApplications'
import StatusBadge from '../components/StatusBadge'
import Modal from '../components/Modal'
import ApplicationForm from '../components/ApplicationForm'
import { ALL_STATUSES, STATUS_CONFIG, formatDate } from '../utils/statusConfig'

export default function ApplicationsPage() {
  const [statusFilter, setStatusFilter] = useState('')
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const filters = {}
  if (statusFilter) filters.status = statusFilter
  if (search) filters.search = search

  const { applications, loading, error, create, remove } = useApplications(filters)

  const handleCreate = async (data) => {
    setSubmitting(true)
    try {
      await create(data)
      setShowAdd(false)
    } finally {
      setSubmitting(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    setSearch(searchInput)
  }

  const handleDelete = async (e, id) => {
    e.preventDefault()
    e.stopPropagation()
    if (!confirm('Delete this application?')) return
    await remove(id)
  }

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
          Applications
        </h1>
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
            transition: 'opacity 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          + Add
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            placeholder="Search company or role..."
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              color: 'var(--text)',
              padding: '0.5rem 0.85rem',
              fontSize: '0.8rem',
              fontFamily: 'var(--font-mono)',
              width: 240,
              outline: 'none',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--accent-border)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
          <button type="submit" style={{
            padding: '0.5rem 0.85rem',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            color: 'var(--text-muted)',
            fontSize: '0.8rem',
          }}>Search</button>
          {search && (
            <button type="button" onClick={() => { setSearch(''); setSearchInput('') }} style={{
              padding: '0.5rem 0.85rem',
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              color: 'var(--text-muted)',
              fontSize: '0.8rem',
            }}>Clear</button>
          )}
        </form>

        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setStatusFilter('')}
            style={{
              padding: '0.4rem 0.85rem',
              background: !statusFilter ? 'var(--bg-elevated)' : 'transparent',
              border: `1px solid ${!statusFilter ? 'var(--border-light)' : 'var(--border)'}`,
              borderRadius: '999px',
              color: !statusFilter ? 'var(--text)' : 'var(--text-muted)',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              cursor: 'pointer',
            }}
          >All</button>
          {ALL_STATUSES.map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s === statusFilter ? '' : s)}
              style={{
                padding: '0.4rem 0.85rem',
                background: statusFilter === s ? STATUS_CONFIG[s].bg : 'transparent',
                border: `1px solid ${statusFilter === s ? STATUS_CONFIG[s].border : 'var(--border)'}`,
                borderRadius: '999px',
                color: statusFilter === s ? STATUS_CONFIG[s].color : 'var(--text-muted)',
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {STATUS_CONFIG[s].label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
      }}>
        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.875rem' }}>
            Loading...
          </div>
        ) : error ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--red)', fontSize: '0.875rem' }}>
            Failed to load data. Is the backend running?
          </div>
        ) : applications.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>🔍</div>
            <p style={{ fontSize: '0.875rem' }}>No applications found.</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {['Company', 'Role', 'Status', 'Location', 'Applied', 'Deadline', ''].map(h => (
                    <th key={h} style={{
                      padding: '0.75rem 1rem',
                      textAlign: 'left',
                      fontSize: '0.68rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--text-dim)',
                      fontWeight: 500,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      whiteSpace: 'nowrap',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {applications.map((app, i) => (
                  <tr
                    key={app.id}
                    className="fade-in"
                    style={{
                      borderBottom: i < applications.length - 1 ? '1px solid var(--border)' : 'none',
                      cursor: 'pointer',
                      transition: 'background 0.1s',
                      animationDelay: `${i * 0.03}s`,
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-elevated)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <Link to={`/applications/${app.id}`} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <div style={{
                          width: 28, height: 28, borderRadius: 6,
                          background: 'var(--bg-elevated)',
                          border: '1px solid var(--border)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)',
                          flexShrink: 0,
                        }}>
                          {app.company.charAt(0).toUpperCase()}
                        </div>
                        <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{app.company}</span>
                      </Link>
                    </td>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <Link to={`/applications/${app.id}`} style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                        {app.role}
                      </Link>
                    </td>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <StatusBadge status={app.status} size="sm" />
                    </td>
                    <td style={{ padding: '0.85rem 1rem', fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      {app.location || <span style={{ color: 'var(--text-dim)' }}>—</span>}
                    </td>
                    <td style={{ padding: '0.85rem 1rem', fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap' }}>
                      {formatDate(app.applied_date) || <span style={{ color: 'var(--text-dim)' }}>—</span>}
                    </td>
                    <td style={{ padding: '0.85rem 1rem', fontSize: '0.78rem', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap' }}>
                      {app.deadline ? (
                        <span style={{ color: new Date(app.deadline) < new Date() ? 'var(--red)' : 'var(--text-muted)' }}>
                          {formatDate(app.deadline)}
                        </span>
                      ) : <span style={{ color: 'var(--text-dim)' }}>—</span>}
                    </td>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <button
                        onClick={(e) => handleDelete(e, app.id)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--text-dim)',
                          fontSize: '0.85rem',
                          padding: '4px 8px',
                          borderRadius: 4,
                          transition: 'color 0.15s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.color = 'var(--red)'}
                        onMouseLeave={e => e.currentTarget.style.color = 'var(--text-dim)'}
                        title="Delete"
                      >✕</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
