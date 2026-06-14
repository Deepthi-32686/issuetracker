import { Link, NavLink } from 'react-router-dom'
import { Button } from './ui/Button.jsx'

export function PublicTopNav() {
  return (
    <header className="public-nav">
      <div className="public-nav-inner">
        <Link to="/" className="logo">
          IssueTracker<span className="logo-dot">.</span>
        </Link>

        <nav className="public-links" aria-label="Public navigation">
          <a href="/#home">Home</a>
          <a href="/#features">Features</a>
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
        </nav>

        <div className="public-actions">
          <Button as={NavLink} to="/login" variant="ghost">
            Login
          </Button>
          <Button as={NavLink} to="/signup" variant="primary">
            Signup
          </Button>
        </div>
      </div>
    </header>
  )
}

