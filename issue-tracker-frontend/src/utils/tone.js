export function toneForStatus(status) {
  if (status === 'OPEN') return 'danger'
  if (status === 'PENDING') return 'warn'
  if (status === 'CLOSED') return 'success'
  return 'neutral'
}

export function toneForPriority(priority) {
  if (priority === 'HIGH') return 'danger'
  if (priority === 'MEDIUM') return 'warn'
  if (priority === 'LOW') return 'info'
  return 'neutral'
}

