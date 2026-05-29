export const STATUS_CONFIG = {
  saved: {
    label: 'Saved',
    color: 'var(--text-muted)',
    bg: 'rgba(122,122,144,0.12)',
    border: 'rgba(122,122,144,0.3)',
  },
  applied: {
    label: 'Applied',
    color: 'var(--blue)',
    bg: 'var(--blue-dim)',
    border: 'rgba(96,165,250,0.3)',
  },
  phone_screen: {
    label: 'Phone Screen',
    color: 'var(--yellow)',
    bg: 'var(--yellow-dim)',
    border: 'rgba(251,191,36,0.3)',
  },
  interview: {
    label: 'Interview',
    color: 'var(--purple)',
    bg: 'var(--purple-dim)',
    border: 'rgba(167,139,250,0.3)',
  },
  offer: {
    label: 'Offer',
    color: 'var(--accent)',
    bg: 'var(--accent-dim)',
    border: 'var(--accent-border)',
  },
  rejected: {
    label: 'Rejected',
    color: 'var(--red)',
    bg: 'var(--red-dim)',
    border: 'rgba(248,113,113,0.3)',
  },
  withdrawn: {
    label: 'Withdrawn',
    color: 'var(--orange)',
    bg: 'var(--orange-dim)',
    border: 'rgba(251,146,60,0.3)',
  },
}

export const ALL_STATUSES = Object.keys(STATUS_CONFIG)

export function formatDate(dateStr) {
  if (!dateStr) return null
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
