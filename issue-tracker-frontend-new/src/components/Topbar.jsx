import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { LogOut, Search } from 'lucide-react'
import { useAuth } from '../auth/AuthProvider.jsx'
import { Button } from './ui/Button.jsx'

function titleFromPath(pathname) {
  if (pathname.startsWith('/app/issues/new')) return 'Create Issue'
  if (pathname.match(/^\/app\/issues\/[^/]+\/edit/)) return 'Edit Issue'
  if (pathname.match(/^\/app\/issues\/[^/]+/)) return 'Issue Details'
  if (pathname.startsWith('/app/issues')) return 'Issues List'
  if (pathname.startsWith('/app/users')) return 'User Management'
  if (pathname.startsWith('/app/profile')) return 'Profile & Settings'
  return 'Dashboard'
}

export function Topbar() {
  const { pathname } = useLocation()
  const title = useMemo(() => titleFromPath(pathname), [pathname])
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  const initial = useMemo(() => {
    const name = user?.name || 'U'
    return name[0].toUpperCase()
  }, [user])

  function handleSearchSubmit(e) {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/app/issues?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  return (
    <header className="topbar">
      <div className="topbar-title">{title}</div>

      <div className="topbar-actions">
        <form onSubmit={handleSearchSubmit} className="topbar-search">
          <Search size={16} style={{ opacity: 0.6 }} />
          <input
            placeholder="Search tickets, IDs…"
            aria-label="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        <div className="topbar-user">
          <div className="avatar" aria-hidden="true">
            {initial}
          </div>
          <div className="topbar-user-meta">
            <div className="topbar-user-name">{user?.name || 'Loading…'}</div>
            <div className="topbar-user-role">{user?.role || 'USER'}</div>
          </div>
        </div>

        <Button
          variant="ghost"
          className="logout-btn"
          onClick={() => {
            logout()
            navigate('/')
          }}
          title="Logout"
        >
          <LogOut size={18} style={{ color: '#dc2626' }} />
        </Button>
      </div>
    </header>
  )
}
