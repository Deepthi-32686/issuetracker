export function formatIssueId(id) {
  if (id === null || id === undefined) return ''
  const n = typeof id === 'number' ? id : Number(id)
  if (Number.isFinite(n)) return `ISS-${String(n).padStart(4, '0')}`
  return String(id)
}

export function assigneeName(issue) {
  if (!issue) return ''
  if (typeof issue.assignedTo === 'string' && issue.assignedTo) return issue.assignedTo
  if (issue.assignee && typeof issue.assignee === 'object') {
    return issue.assignee.name || issue.assignee.email || ''
  }
  if (typeof issue.assignee === 'string') return issue.assignee
  return 'Unassigned'
}
