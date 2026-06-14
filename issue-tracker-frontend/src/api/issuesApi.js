import { http } from './http.js'

// Ready for FastAPI gateway integration (proxying to Spring Boot).
// Suggested endpoints (adjust to your backend):
// GET    /issues
// POST   /issues
// GET    /issues/{id}
// PUT    /issues/{id}
// PATCH  /issues/{id}/status
// POST   /issues/{id}/comments

export const issuesApi = {
  async list(params) {
    const page = params?.page || 1
    const size = params?.size || 100
    const { data } = await http.get(`/taskservice/getalltasks/${page}/${size}`)
    return (data.tasks || []).map(t => ({...t, id: t._id}))
  },
  async get(id) {
    const { data } = await http.get(`/taskservice/gettask/${id}`)
    return { ...data.task, id: data.task._id }
  },
  async create(payload) {
    const { data } = await http.post('/taskservice/createtask', payload)
    return data
  },
  async update(id, payload) {
    const { data } = await http.put(`/taskservice/updatetask/${id}`, payload)
    return data
  },
  async remove(id) {
    const { data } = await http.delete(`/taskservice/deletetask/${id}`)
    return data
  },
  async addComment(id, payload) {
    // This isn't natively in TaskHub's taskservice, but keeping it as a stub
    // so the React frontend doesn't crash if they try to add a comment
    console.warn("addComment is not supported by TaskHub backend yet")
    return {}
  },
}
