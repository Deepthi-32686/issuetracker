/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { authApi } from '../api/authApi.js'

const AUTH_STORAGE_KEY = 'issue-tracker.auth'

const AuthContext = createContext(null)

function readStoredAuth() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => readStoredAuth())
  
  const isAuthenticated = useMemo(() => Boolean(auth?.token), [auth])

  useEffect(() => {
    try {
      if (auth) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth))
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY)
      }
    } catch (e) {
      console.error(e)
    }
  }, [auth])

  const login = useCallback(async ({ email, password }) => {
    const res = await authApi.login({ email, password })
    setAuth(res)
    toast.success(`Logged in as ${res.user.name}`)
    return { ok: true }
  }, [])

  const signup = useCallback(async ({ name, email, password, role }) => {
    const res = await authApi.signup({ name, email, password, role })
    setAuth(res)
    toast.success(`Registered and logged in as ${res.user.name}!`)
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    setAuth(null)
    toast('Logged out successfully')
  }, [])

  const value = useMemo(
    () => ({
      auth,
      user: auth?.user ?? null,
      token: auth?.token ?? null,
      isAuthenticated,
      login,
      signup,
      logout,
      setAuth,
    }),
    [auth, isAuthenticated, login, signup, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}