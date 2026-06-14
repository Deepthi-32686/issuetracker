/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { authApi } from '../api/authApi.js'

const STORAGE_KEY = 'issue-tracker.auth'

const AuthContext = createContext(null)

function readStoredAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => readStoredAuth())
  const isAuthenticated = Boolean(auth?.token)

  useEffect(() => {
    try {
      if (auth) localStorage.setItem(STORAGE_KEY, JSON.stringify(auth))
      else localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }, [auth])

  const login = useCallback(async ({ email, password }) => {
    // Try real API first (FastAPI gateway). If not available, fall back to demo login.
    try {
      const res = await authApi.login({ email, password })
      const token = res.token || res; // handle direct token or object
      const decoded = parseJwt(token);
      const user = {
          id: decoded.id,
          name: decoded.name || decoded.sub,
          email: decoded.email || email,
          role: decoded.role || 'USER'
      };
      setAuth({ token, user })
      toast.success('Login successful')
      return { ok: true }
    } catch {
      // Demo mode fallback for prototype/demo
      setAuth({
        token: 'demo-token',
        user: { name: 'Demo User', email, role: 'USER' },
      })
      toast.success('Login successful (Demo mode)')
      return { ok: true, demo: true }
    }
  }, [])

  const signup = useCallback(async ({ name, email, password, role }) => {
    try {
      const res = await authApi.signup({ name, email, password, role })
      setAuth(res)
      toast.success('Account created')
      return { ok: true }
    } catch {
      setAuth({
        token: 'demo-token',
        user: { name, email, role: role || 'USER' },
      })
      toast.success('Account created (Demo mode)')
      return { ok: true, demo: true }
    }
  }, [])

  const logout = useCallback(() => {
    setAuth(null)
    toast('Logged out')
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
    [auth, isAuthenticated, login, logout, signup],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
