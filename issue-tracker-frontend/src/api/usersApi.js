import { http } from './http.js'

// Admin endpoints (adjust to your gateway/backend):
// GET  /users
// POST /users
// PUT  /users/{id}
// DELETE /users/{id}

export const usersApi = {
  async list() {
    const { data } = await http.get('/users')
    return data
  },
  async create(payload) {
    const { data } = await http.post('/users', payload)
    return data
  },
  async update(id, payload) {
    const { data } = await http.put(`/users/${id}`, payload)
    return data
  },
  async remove(id) {
    const { data } = await http.delete(`/users/${id}`)
    return data
  },
}

