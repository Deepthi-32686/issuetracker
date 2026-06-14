import { Link, useNavigate } from 'react-router-dom'
import heroImg from '../assets/hero.png'
import { PublicTopNav } from '../components/PublicTopNav.jsx'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'

const features = [
  { title: 'Real-time tracking', desc: 'Monitor issues live across teams and departments.' },
  { title: 'Issue assignment', desc: 'Assign issues to members with role-based control.' },
  { title: 'Priority management', desc: 'Organize work with priority tags and status labels.' },
  { title: 'Analytics dashboard', desc: 'Charts and reports for performance and resolution time.' },
  { title: 'Notifications', desc: 'Instant updates like “New Comment Added” and more.' },
]

export function LandingPage() {
  const navigate = useNavigate()

  return (
    <>
      <PublicTopNav />

      <section id="home" className="landing-hero">
        <div className="landing-hero-inner">
          <div className="landing-copy">
            <div className="pill">Modern • Secure • Role-based</div>
            <h1 className="landing-title">Track, Manage & Resolve Issues Efficiently</h1>
            <p className="landing-subtitle">
              A centralized issue tracking dashboard for teams and organizations.
            </p>
            <div className="landing-cta">
              <Button onClick={() => navigate('/signup')}>Get Started</Button>
              <Button variant="secondary" onClick={() => navigate('/login')}>
                Explore Dashboard
              </Button>
            </div>
            <div className="landing-meta">
              <span>Secure</span>
              <span>Reliable</span>
              <span>Fast</span>
            </div>
          </div>

          <div className="landing-visual" aria-hidden="true">
            <img src={heroImg} alt="" />
            <div className="glow" />
          </div>
        </div>
      </section>

      <section id="features" className="landing-section">
        <div className="section-head">
          <h2>Features</h2>
          <p>Everything you need for a professional issue management system.</p>
        </div>

        <div className="grid-3">
          {features.map((f) => (
            <Card key={f.title}>
              <CardHeader>
                <CardTitle>{f.title}</CardTitle>
              </CardHeader>
              <CardBody>{f.desc}</CardBody>
            </Card>
          ))}
        </div>
      </section>

      <section id="about" className="landing-section subtle">
        <div className="section-head">
          <h2>About</h2>
          <p>
            A comprehensive solution for modern software teams.
          </p>
        </div>
        <Card className="about-card">
          <CardBody>
            Our platform provides end-to-end issue tracking with robust role-based access control, real-time collaboration tools, and deep integration capabilities.
          </CardBody>
        </Card>
      </section>

      <footer id="contact" className="landing-footer">
        <div className="footer-inner">
          <div>
            <div className="logo">
              IssueTracker<span className="logo-dot">.</span>
            </div>
            <div className="footer-muted">A modern issue tracking platform.</div>
          </div>
          <div className="footer-cols">
            <div>
              <div className="footer-title">Contact</div>
              <div className="footer-muted">team@example.com</div>
              <div className="footer-muted">+91 90000 00000</div>
            </div>
            <div>
              <div className="footer-title">Product</div>
              <div className="footer-muted">Features</div>
            </div>
            <div>
              <div className="footer-title">Quick Links</div>
              <Link to="/login" className="footer-link">
                Login
              </Link>
              <Link to="/signup" className="footer-link">
                Signup
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

