import { useState } from 'react'
import { ALL_STATUSES, STATUS_CONFIG } from '../utils/statusConfig'

const inputStyle = {
  width: '100%',
  background: 'var(--bg-elevated)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius)',
  color: 'var(--text)',
  padding: '0.6rem 0.75rem',
  fontSize: '0.875rem',
  outline: 'none',
  transition: 'border-color 0.15s',
}

const labelStyle = {
  display: 'block',
  fontSize: '0.72rem',
  fontFamily: 'var(--font-mono)',
  color: 'var(--text-muted)',
  marginBottom: '0.4rem',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  )
}

export default function ApplicationForm({ initial = {}, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState({
    company: '',
    role: '',
    status: 'saved',
    location: '',
    salary_range: '',
    job_link: '',
    applied_date: '',
    deadline: '',
    contact_name: '',
    contact_email: '',
    notes: '',
    ...initial,
  })

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = { ...form }
    Object.keys(payload).forEach(k => { if (payload[k] === '') payload[k] = null })
    onSubmit(payload)
  }

  const focusStyle = { borderColor: 'var(--accent-border)' }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
        <Field label="Company *">
          <input
            required
            style={inputStyle}
            value={form.company}
            onChange={set('company')}
            placeholder="Google"
            onFocus={e => Object.assign(e.target.style, focusStyle)}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </Field>
        <Field label="Role *">
          <input
            required
            style={inputStyle}
            value={form.role}
            onChange={set('role')}
            placeholder="Software Engineer"
            onFocus={e => Object.assign(e.target.style, focusStyle)}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </Field>
        <Field label="Status">
          <select
            style={{ ...inputStyle, cursor: 'pointer' }}
            value={form.status}
            onChange={set('status')}
          >
            {ALL_STATUSES.map(s => (
              <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
            ))}
          </select>
        </Field>
        <Field label="Location">
          <input
            style={inputStyle}
            value={form.location || ''}
            onChange={set('location')}
            placeholder="San Francisco, CA / Remote"
            onFocus={e => Object.assign(e.target.style, focusStyle)}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </Field>
        <Field label="Applied Date">
          <input
            type="date"
            style={{ ...inputStyle, colorScheme: 'dark' }}
            value={form.applied_date || ''}
            onChange={set('applied_date')}
          />
        </Field>
        <Field label="Deadline">
          <input
            type="date"
            style={{ ...inputStyle, colorScheme: 'dark' }}
            value={form.deadline || ''}
            onChange={set('deadline')}
          />
        </Field>
        <Field label="Salary Range">
          <input
            style={inputStyle}
            value={form.salary_range || ''}
            onChange={set('salary_range')}
            placeholder="$120k–$160k"
            onFocus={e => Object.assign(e.target.style, focusStyle)}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </Field>
        <Field label="Job Link">
          <input
            style={inputStyle}
            value={form.job_link || ''}
            onChange={set('job_link')}
            placeholder="https://..."
            onFocus={e => Object.assign(e.target.style, focusStyle)}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </Field>
        <Field label="Contact Name">
          <input
            style={inputStyle}
            value={form.contact_name || ''}
            onChange={set('contact_name')}
            placeholder="Jane Smith"
            onFocus={e => Object.assign(e.target.style, focusStyle)}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </Field>
        <Field label="Contact Email">
          <input
            type="email"
            style={inputStyle}
            value={form.contact_email || ''}
            onChange={set('contact_email')}
            placeholder="jane@company.com"
            onFocus={e => Object.assign(e.target.style, focusStyle)}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </Field>
      </div>
      <Field label="Notes">
        <textarea
          style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }}
          value={form.notes || ''}
          onChange={set('notes')}
          placeholder="Referral from John, strong match for the ML infra team..."
          onFocus={e => Object.assign(e.target.style, focusStyle)}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />
      </Field>

      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
        <button
          type="button"
          onClick={onCancel}
          style={{
            padding: '0.6rem 1.25rem',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            color: 'var(--text-muted)',
            fontSize: '0.875rem',
            fontWeight: 600,
          }}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          style={{
            padding: '0.6rem 1.5rem',
            background: submitting ? 'var(--bg-elevated)' : 'var(--accent)',
            border: 'none',
            borderRadius: 'var(--radius)',
            color: submitting ? 'var(--text-muted)' : '#0a0a0f',
            fontSize: '0.875rem',
            fontWeight: 700,
            letterSpacing: '0.02em',
            transition: 'all 0.15s',
          }}
        >
          {submitting ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  )
}
