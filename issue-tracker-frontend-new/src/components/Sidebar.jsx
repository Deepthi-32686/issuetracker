import { NavLink } from 'react-router-dom'
import {
  ClipboardList,
  Gauge,
  Settings,
  Users,
} from 'lucide-react'
import { useAuth } from '../auth/AuthProvider.jsx'

const navItems = [
  {
    to: '/app/dashboard',
    label: 'Dashboard',
    icon: Gauge,
  },
  {
    to: '/app/issues',
    label: 'Issues',
    icon: ClipboardList,
  },
  {
    to: '/app/users',
    label: 'Users',
    icon: Users,
    adminOnly: true,
  },
  {
    to: '/app/profile',
    label: 'Settings',
    icon: Settings,
  },
]

export function Sidebar() {
  const { user } = useAuth()

  const role = user?.role || 'USER'

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="sidebar-logo">
          IF
        </div>
        <div className="sidebar-meta">
          <div className="sidebar-title">IssueFlow</div>
          <div className="sidebar-subtitle">{role}</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems
          .filter(
            (item) =>
              !(
                item.adminOnly &&
                role !== 'ADMIN'
              )
          )
          .map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive
                    ? 'nav-item active'
                    : 'nav-item'
                }
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
      </nav>

    </aside>
  )
}