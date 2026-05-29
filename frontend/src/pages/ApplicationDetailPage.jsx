import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { applicationService } from '../services/applicationService'
import StatusBadge from '../components/StatusBadge'
import Modal from '../components/Modal'
import ApplicationForm from '../components/ApplicationForm'
import { formatDate } from '../utils/statusConfig'

function InfoRow({ label, value, mono = false }) {
  if (!value) return null
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
      <span style={{
        fontSize: '0.68rem', fontFamily: 'var(--font-mono)',
        color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.06em',
      }}>{label}</span>
      <span style={{
        fontSize: '0.875rem',
        fontFamily: mono ? 'var(--font-mono)' : 'var(--font-display)',
        color: 'var(--text)',
      }}>{value}</span>
    </div>
  )
}

export default function ApplicationDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [app, setApp] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showEdit, setShowEdit] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    applicationService.getById(id)
      .then(setApp)
      .catch(() => navigate('/applications'))
      .finally(() => setLoading(false))
  }, [id])

  const handleUpdate = async (data) => {
    setSubmitting(true)
    try {
      const updated = await applicationService.update(id, data)
      setApp(updated)
      setShowEdit(false)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Delete this application?')) return
    await applicationService.delete(id)
    navigate('/applications')
  }

  if (loading) return (
    <div style={{ maxWidth: 800, margin: '3rem auto', padding: '0 1.5rem', textAlign: 'center', color: 'var(--text-dim)' }}>
      Loading...
    </div>
  )

  if (!app) return null

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Back */}
      <Link to="/applications" style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
        fontSize: '0.8rem', fontFamily: 'var(--font-mono)',
        color: 'var(--text-muted)', marginBottom: '1.5rem',
        transition: 'color 0.15s',
      }}
        onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
        onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
      >
        ← Back
      </Link>

      {/* Header */}
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.5rem',
        marginBottom: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: 48, height: 48, borderRadius: 10,
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent)',
              flexShrink: 0,
            }}>
              {app.company.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 style={{ fontSize: '1.3rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>
                {app.company}
              </h1>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                {app.role}
              </div>
            </div>
          </div>
          <StatusBadge status={app.status} size="lg" />
        </div>
      </div>

      {/* Details Grid */}
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.5rem',
        marginBottom: '1rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '1.25rem',
      }}>
        <InfoRow label="Location" value={app.location} />
        <InfoRow label="Salary Range" value={app.salary_range} mono />
        <InfoRow label="Applied" value={formatDate(app.applied_date)} mono />
        <InfoRow label="Deadline" value={formatDate(app.deadline)} mono />
        <InfoRow label="Contact" value={app.contact_name} />
        <InfoRow label="Contact Email" value={app.contact_email} mono />
        {app.job_link && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Job Link</span>
            <a href={app.job_link} target="_blank" rel="noreferrer" style={{
              fontSize: '0.875rem', fontFamily: 'var(--font-mono)', color: 'var(--accent)',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>{app.job_link}</a>
          </div>
        )}
      </div>

      {/* Notes */}
      {app.notes && (
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem',
          marginBottom: '1rem',
        }}>
          <div style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
            Notes
          </div>
          <p style={{ fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--text-muted)', whiteSpace: 'pre-wrap' }}>
            {app.notes}
          </p>
        </div>
      )}

      {/* Timestamps */}
      <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', marginBottom: '1.5rem' }}>
        Added {new Date(app.created_at).toLocaleString()} · Updated {new Date(app.updated_at).toLocaleString()}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button
          onClick={() => setShowEdit(true)}
          style={{
            padding: '0.6rem 1.5rem',
            background: 'var(--accent)',
            border: 'none',
            borderRadius: 'var(--radius)',
            color: '#0a0a0f',
            fontWeight: 700,
            fontSize: '0.875rem',
          }}
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          style={{
            padding: '0.6rem 1.25rem',
            background: 'transparent',
            border: '1px solid var(--red-dim)',
            borderRadius: 'var(--radius)',
            color: 'var(--red)',
            fontSize: '0.875rem',
            fontWeight: 600,
          }}
        >
          Delete
        </button>
      </div>

      <Modal open={showEdit} onClose={() => setShowEdit(false)} title="Edit Application">
        <ApplicationForm
          initial={app}
          onSubmit={handleUpdate}
          onCancel={() => setShowEdit(false)}
          submitting={submitting}
        />
      </Modal>
    </div>
  )
}
