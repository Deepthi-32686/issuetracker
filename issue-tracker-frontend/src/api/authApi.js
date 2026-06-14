import { http } from './http.js'

// NOTE: Adjust endpoint paths to match your FastAPI gateway.
// This file is ready for integration; the UI also supports demo fallback if these fail.

export const authApi = {
  async login({ email, password }) {
    // TaskHub_Project uses 'username' and 'password'
    const { data } = await http.post('/authservice/signin', { username: email, password })
    return data
  },
  async signup({ name, email, password, role }) {
    // TaskHub_Project signup expects fullname, email, phone, password, retypepassword
    const { data } = await http.post('/authservice/signup', { 
      fullname: name, 
      email, 
      phone: "0000000000", // Defaulting phone as it's required by TaskHub schema
      password, 
      retypepassword: password 
    })
    return data
  },
}

