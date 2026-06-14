import { useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { LogOut, Search } from 'lucide-react'
import { useAuth } from '../auth/AuthProvider.jsx'
import { Button } from './ui/Button.jsx'

function titleFromPath(pathname) {
  if (pathname.startsWith('/app/issues/new')) return 'Create Issue'
  if (pathname.match(/^\/app\/issues\/[^/]+\/edit/)) return 'Edit Issue'
  if (pathname.match(/^\/app\/issues\/[^/]+/)) return 'Issue Details'
  if (pathname.startsWith('/app/issues')) return 'Issues'
  if (pathname.startsWith('/app/reports')) return 'Reports & Analytics'
  if (pathname.startsWith('/app/users')) return 'User Management'
  if (pathname.startsWith('/app/profile')) return 'Profile & Settings'
  return 'Dashboard'
}

export function Topbar() {
  const { pathname } = useLocation()
  const title = useMemo(() => titleFromPath(pathname), [pathname])
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <header className="topbar">
      <div className="topbar-title">{title}</div>

      <div className="topbar-actions">
        <div className="topbar-search">
          <Search size={16} />
          <input placeholder="Search…" aria-label="Search" />
        </div>

        <div className="topbar-user">
          <div className="avatar" aria-hidden="true">
            {(user?.name || 'U')[0].toUpperCase()}
          </div>
          <div className="topbar-user-meta">
            <div className="topbar-user-name">{user?.name || 'User'}</div>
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
          <LogOut size={18} />
        </Button>
      </div>
    </header>
  )
}

