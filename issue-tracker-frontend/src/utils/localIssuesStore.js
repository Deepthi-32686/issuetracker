const KEY = 'issue-tracker.localIssues'

export function readLocalIssues() {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeLocalIssues(items) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {
    // ignore
  }
}

export function addLocalIssue(issue) {
  const items = readLocalIssues()
  items.unshift(issue)
  writeLocalIssues(items)
  return issue
}

export function removeLocalIssue(id) {
  const items = readLocalIssues().filter((x) => String(x.id) !== String(id))
  writeLocalIssues(items)
}

export function updateLocalIssue(id, patch) {
  const items = readLocalIssues().map((x) => (String(x.id) === String(id) ? { ...x, ...patch } : x))
  writeLocalIssues(items)
}

