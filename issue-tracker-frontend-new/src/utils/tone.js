export function toneForPriority(priority) {
  const p = String(priority).toUpperCase()
  if (p === 'HIGH') return 'danger'
  if (p === 'MEDIUM') return 'warn'
  return 'neutral'
}

export function toneForStatus(status) {
  const s = String(status).toUpperCase()
  if (s === 'CLOSED') return 'success'
  if (s === 'PENDING') return 'warn'
  return 'info'
}
