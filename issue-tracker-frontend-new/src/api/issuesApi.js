import { issuesDb, usersDb } from '../data/mockDb.js'

function getCurrentUser() {
  try {
    const raw = localStorage.getItem('issue-tracker.auth')
    const auth = raw ? JSON.parse(raw) : null
    return auth?.user || null
  } catch {
    return null
  }
}

export const issuesApi = {
  async list() {
    return issuesDb().list()
  },

  async get(id) {
    const issue = issuesDb().list().find((x) => String(x.id) === String(id))
    if (!issue) throw new Error('Issue not found.')
    return issue
  },

  async create(payload) {
    const currentUser = getCurrentUser()
    const assignee = payload.assigneeId 
      ? usersDb().list().find((u) => String(u.id) === String(payload.assigneeId)) 
      : null

    const created = issuesDb().create({
      title: payload.title,
      description: payload.description,
      priority: payload.priority || 'MEDIUM',
      category: payload.category || 'General',
      status: payload.status || 'OPEN',
      reporter: currentUser ? { id: currentUser.id, name: currentUser.name, email: currentUser.email } : null,
      assignee: assignee ? { id: assignee.id, name: assignee.name, email: assignee.email } : null,
      comments: [],
    })
    return created
  },

  async update(id, payload) {
    const issue = issuesDb().list().find((x) => String(x.id) === String(id))
    if (!issue) throw new Error('Issue not found.')

    // Map assigneeId to assignee object if provided
    let assigneeObj = issue.assignee
    if (payload.assigneeId !== undefined) {
      const assignee = payload.assigneeId
        ? usersDb().list().find((u) => String(u.id) === String(payload.assigneeId))
        : null
      assigneeObj = assignee ? { id: assignee.id, name: assignee.name, email: assignee.email } : null
    }

    const updated = issuesDb().update(id, {
      title: payload.title !== undefined ? payload.title : issue.title,
      description: payload.description !== undefined ? payload.description : issue.description,
      priority: payload.priority !== undefined ? payload.priority : issue.priority,
      status: payload.status !== undefined ? payload.status : issue.status,
      category: payload.category !== undefined ? payload.category : issue.category,
      assignee: assigneeObj,
    })
    return updated
  },

  async remove(id) {
    return issuesDb().remove(id)
  },

  async addComment(id, payload) {
    const issue = issuesDb().list().find((x) => String(x.id) === String(id))
    if (!issue) throw new Error('Issue not found.')

    const currentUser = getCurrentUser()
    const nextComments = Array.isArray(issue.comments) ? [...issue.comments] : []
    
    nextComments.push({
      id: `comment-${Date.now()}`,
      text: payload.text,
      user: currentUser ? { id: currentUser.id, name: currentUser.name, email: currentUser.email } : null,
      createdAt: new Date().toISOString(),
    })

    const updated = issuesDb().update(id, { comments: nextComments })
    return updated
  },
}
