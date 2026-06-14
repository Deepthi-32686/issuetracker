import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()

const STORAGE_KEY = 'issue-tracker.auth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)

  // Load from localStorage on refresh
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const data = JSON.parse(raw)
      setUser(data.user)
      setToken(data.token)
    }
  }, [])

  // LOGIN
  const login = (data) => {
    setUser(data.user)
    setToken(data.token)

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }

  // LOGOUT
  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)