import { usersDb } from '../data/mockDb.js'

function makeToken(user) {
  return `mock-jwt-${user.id}-${Date.now()}`
}

export const authApi = {
  async login({ email, password }) {
    const db = usersDb()
    const users = db.list()
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
    
    if (!found || found.password !== password) {
      throw new Error('Invalid email or password.')
    }
    
    if (!found.active) {
      throw new Error('Account is deactivated.')
    }

    return {
      token: makeToken(found),
      user: {
        id: found.id,
        name: found.name,
        email: found.email,
        role: found.role,
      },
    }
  },

  async signup({ name, email, password, role }) {
    const db = usersDb()
    const users = db.list()
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('Email already registered.')
    }

    const created = db.create({
      name,
      email,
      password,
      role: role || 'USER',
      active: true,
    })

    return {
      token: makeToken(created),
      user: {
        id: created.id,
        name: created.name,
        email: created.email,
        role: created.role,
      },
    }
  },
}
