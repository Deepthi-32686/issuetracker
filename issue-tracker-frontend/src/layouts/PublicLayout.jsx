import { Outlet, useLocation } from 'react-router-dom'
import { PublicTopNav } from '../components/PublicTopNav.jsx'

export function PublicLayout() {
  const location = useLocation()
  const showNav = location.pathname === '/' // Landing has nav inside; keep for consistency

  return (
    <div className="public-bg">
      {showNav ? null : <PublicTopNav />}
      <Outlet />
    </div>
  )
}

