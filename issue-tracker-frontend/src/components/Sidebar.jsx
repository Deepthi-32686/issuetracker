import { NavLink } from 'react-router-dom'
import {
  BarChart3,
  ClipboardList,
  Gauge,
  Settings,
  Users,
} from 'lucide-react'
import { useAuth } from '../auth/AuthProvider.jsx'

export function Sidebar() {
  const { user } = useAuth()
  const role = user?.role || 'USER'

  const navItems = role === 'ADMIN' ? [
    { to: '/app/dashboard', label: 'Dashboard', icon: Gauge },
    { to: '/app/users', label: 'Users', icon: Users },
    { to: '/app/issues', label: 'Issues', icon: ClipboardList },
    { to: '/app/reports', label: 'Reports', icon: BarChart3 },
    { to: '/app/profile', label: 'Settings', icon: Settings },
  ] : [
    { to: '/app/dashboard', label: 'Dashboard', icon: Gauge },
    { to: '/app/issues', label: 'My Issues', icon: ClipboardList },
    { to: '/app/profile', label: 'Settings', icon: Settings },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="sidebar-logo">
          IT<span className="logo-dot">.</span>
        </div>
        <div className="sidebar-meta">
          <div className="sidebar-title">Issue Tracker</div>
          <div className="sidebar-subtitle">{role}</div>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="App navigation">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-hint">
          Prototype mode: UI ready, API can be connected to FastAPI → Spring Boot → DB.
        </div>
      </div>
    </aside>
  )
}
