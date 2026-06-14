import { usersDb } from '../data/mockDb.js'

export const usersApi = {
  async list() {
    return usersDb().list()
  },
  async create(payload) {
    return usersDb().create({
      ...payload,
      active: true,
    })
  },
  async update(id, payload) {
    return usersDb().update(id, payload)
  },
  async remove(id) {
    return usersDb().remove(id)
  },
}
