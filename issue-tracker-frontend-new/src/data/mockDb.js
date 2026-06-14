const USERS_KEY = 'issueflow.mock.users'
const ISSUES_KEY = 'issueflow.mock.issues'

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // ignore
  }
}

function nextId(items) {
  const max = items.reduce((m, x) => Math.max(m, Number(x.id) || 0), 0)
  return max + 1
}

export function ensureSeed() {
  const users = readJson(USERS_KEY, null)
  const issues = readJson(ISSUES_KEY, null)

  const now = new Date().toISOString()

  // Always seed these 5 exact users
  const seededUsers = [
    {
      id: 1,
      name: 'Admin User',
      email: 'admin@gmail.com',
      password: '125',
      role: 'ADMIN',
      active: true,
      createdAt: now,
    },
    {
      id: 2,
      name: 'Manager User',
      email: 'manager@gmail.com',
      password: '125',
      role: 'MANAGER',
      active: true,
      createdAt: now,
    },
    {
      id: 3,
      name: 'Ravi',
      email: 'ravi@gmail.com',
      password: '125',
      role: 'USER',
      active: true,
      createdAt: now,
    },
    {
      id: 4,
      name: 'John',
      email: 'john@gmail.com',
      password: '125',
      role: 'USER',
      active: true,
      createdAt: now,
    },
    {
      id: 5,
      name: 'Aman',
      email: 'aman@gmail.com',
      password: '125',
      role: 'USER',
      active: true,
      createdAt: now,
    },
  ]

  // Force seed or override admin/manager/dev users to ensure they exist with password 125
  if (!Array.isArray(users) || users.length === 0) {
    writeJson(USERS_KEY, seededUsers)
  } else {
    // If database exists, verify the admin and manager credentials and devs are present
    seededUsers.forEach(seeded => {
      const idx = users.findIndex(u => u.email.toLowerCase() === seeded.email.toLowerCase())
      if (idx !== -1) {
        users[idx].password = seeded.password
        users[idx].role = seeded.role
        users[idx].name = seeded.name
      } else {
        users.push(seeded)
      }
    })
    writeJson(USERS_KEY, users)
  }

  // Seeding realistic tech tickets
  const seededIssues = [
    {
      id: 1001,
      title: 'Login Authentication Error',
      description: 'System fails to authenticate users when password contains special character strings. Retries throw HTTP 500 error instead of warning message.',
      status: 'OPEN',
      priority: 'HIGH',
      category: 'Auth',
      reporter: { id: 3, name: 'Ravi', email: 'ravi@gmail.com' },
      assignee: null,
      comments: [
        {
          id: 'c1',
          text: 'I will check the encryption algorithms in auth service.',
          user: { id: 2, name: 'Manager User', email: 'manager@gmail.com' },
          createdAt: now,
        }
      ],
      createdAt: now,
      updatedAt: now
    },
    {
      id: 1002,
      title: 'Dashboard Loading Issue',
      description: 'Stats cards take up to 5 seconds to load because the backend does not index the status column in task database tables.',
      status: 'PENDING',
      priority: 'MEDIUM',
      category: 'Performance',
      reporter: { id: 4, name: 'John', email: 'john@gmail.com' },
      assignee: { id: 4, name: 'John', email: 'john@gmail.com' },
      comments: [],
      createdAt: now,
      updatedAt: now
    },
    {
      id: 1003,
      title: 'Profile Update Failure',
      description: 'Updating email preferences resets password to empty string. Validation check is bypassed during updates.',
      status: 'OPEN',
      priority: 'LOW',
      category: 'Other',
      reporter: { id: 5, name: 'Aman', email: 'aman@gmail.com' },
      assignee: null,
      comments: [],
      createdAt: now,
      updatedAt: now
    },
    {
      id: 1004,
      title: 'Ticket Assignment Bug',
      description: 'Assigned Dev column displays empty dash string (-) instead of developer name when managers assign developers to issues.',
      status: 'CLOSED',
      priority: 'HIGH',
      category: 'UI',
      reporter: { id: 3, name: 'Ravi', email: 'ravi@gmail.com' },
      assignee: { id: 5, name: 'Aman', email: 'aman@gmail.com' },
      comments: [],
      createdAt: now,
      updatedAt: now
    }
  ]

  if (!Array.isArray(issues) || issues.length === 0) {
    writeJson(ISSUES_KEY, seededIssues)
  }
}

export function usersDb() {
  ensureSeed()
  return {
    list() {
      return readJson(USERS_KEY, [])
    },
    saveAll(items) {
      writeJson(USERS_KEY, items)
    },
    create(user) {
      const items = readJson(USERS_KEY, [])
      const id = nextId(items)
      const now = new Date().toISOString()
      const created = { ...user, id, createdAt: now }
      items.push(created)
      writeJson(USERS_KEY, items)
      return created
    },
    update(id, patch) {
      const items = readJson(USERS_KEY, [])
      const idx = items.findIndex((u) => String(u.id) === String(id))
      if (idx === -1) throw new Error('User not found')
      items[idx] = { ...items[idx], ...patch }
      writeJson(USERS_KEY, items)
      return items[idx]
    },
    remove(id) {
      const items = readJson(USERS_KEY, []).filter((u) => String(u.id) !== String(id))
      writeJson(USERS_KEY, items)
    },
  }
}

export function issuesDb() {
  ensureSeed()
  return {
    list() {
      return readJson(ISSUES_KEY, [])
    },
    saveAll(items) {
      writeJson(ISSUES_KEY, items)
    },
    create(issue) {
      const items = readJson(ISSUES_KEY, [])
      const id = nextId(items)
      const now = new Date().toISOString()
      const created = {
        id,
        status: 'OPEN',
        priority: 'MEDIUM',
        category: 'General',
        ...issue,
        createdAt: now,
        updatedAt: now,
        comments: [],
      }
      items.unshift(created)
      writeJson(ISSUES_KEY, items)
      return created
    },
    update(id, patch) {
      const items = readJson(ISSUES_KEY, [])
      const idx = items.findIndex((x) => String(x.id) === String(id))
      if (idx === -1) throw new Error('Issue not found')
      const now = new Date().toISOString()
      items[idx] = { ...items[idx], ...patch, updatedAt: now }
      writeJson(ISSUES_KEY, items)
      return items[idx]
    },
    remove(id) {
      const items = readJson(ISSUES_KEY, []).filter((x) => String(x.id) !== String(id))
      writeJson(ISSUES_KEY, items)
    },
  }
}