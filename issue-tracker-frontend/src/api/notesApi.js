import { http } from './http.js'

export const notesApi = {
  getNotes: async (issueId) => {
    const res = await http.get(`/api/notes/issue/${issueId}`)
    return res.data
  },

  createNote: async (issueId, data) => {
    const res = await http.post(`/api/notes/issue/${issueId}`, data)
    return res.data
  },

  updateNote: async (noteId, data) => {
    const res = await http.put(`/api/notes/${noteId}`, data)
    return res.data
  },

  deleteNote: async (noteId) => {
    const res = await http.delete(`/api/notes/${noteId}`)
    return res.data
  }
}
