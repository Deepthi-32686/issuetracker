import { Outlet } from 'react-router-dom'

export function PublicLayout() {
  return (
    <div className="public-bg">
      <Outlet />
    </div>
  )
}
