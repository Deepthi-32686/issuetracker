import { Link, useNavigate } from 'react-router-dom'
import { Button } from './ui/Button.jsx'

export function PublicTopNav() {
  const navigate = useNavigate()

  return (
    <nav className="public-nav">
      <div className="public-nav-inner">
        <Link to="/" className="logo">
          Issue<span>Flow</span>.
        </Link>

        <div className="public-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="public-actions">
          <Button variant="secondary" onClick={() => navigate('/login')}>
            Login
          </Button>
          <Button variant="primary" onClick={() => navigate('/signup')}>
            Signup
          </Button>
        </div>
      </div>
    </nav>
  )
}
