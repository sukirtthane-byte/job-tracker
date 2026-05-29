import { STATUS_CONFIG } from '../utils/statusConfig'

export default function StatusBadge({ status, size = 'md' }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.saved
  const sizes = {
    sm: { fontSize: '0.65rem', padding: '2px 7px' },
    md: { fontSize: '0.72rem', padding: '3px 10px' },
    lg: { fontSize: '0.8rem', padding: '5px 14px' },
  }

  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '5px',
      borderRadius: '999px',
      fontFamily: 'var(--font-mono)',
      fontWeight: 500,
      letterSpacing: '0.04em',
      color: cfg.color,
      background: cfg.bg,
      border: `1px solid ${cfg.border}`,
      whiteSpace: 'nowrap',
      ...sizes[size],
    }}>
      <span style={{
        width: size === 'sm' ? 5 : 6,
        height: size === 'sm' ? 5 : 6,
        borderRadius: '50%',
        background: cfg.color,
        flexShrink: 0,
      }} />
      {cfg.label}
    </span>
  )
}
