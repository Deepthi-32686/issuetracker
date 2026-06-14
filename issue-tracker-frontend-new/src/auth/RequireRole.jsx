import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthProvider.jsx'

export function RequireRole({ role, children }) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    )
  }

  if (user.role !== role) {
    return (
      <Navigate
        to="/app/dashboard"
        replace
      />
    )
  }

  return children
}