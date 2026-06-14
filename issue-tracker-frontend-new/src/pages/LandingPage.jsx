import { Link, useNavigate } from 'react-router-dom'
import { PublicTopNav } from '../components/PublicTopNav.jsx'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'

const features = [
  { title: 'Dynamic Issue Assigning', desc: 'Managers and Admins can assign developers to tickets instantly depending on problem scopes.' },
  { title: 'Secure Authentication', desc: 'Secure backend validation routes ensuring only registered accounts have system access.' },
  { title: 'Role Guarded Navigation', desc: 'Custom workspace permissions tailored for USER, MANAGER, and ADMIN permissions.' },
  { title: 'Full Reports & Charts', desc: 'Track weekly created vs closed metrics, team performances, and resolving times.' },
  { title: 'Instant Feedbacks', desc: 'Leave clear notes and review logs such as "Issue Assigned Successfully" or "Ticket Closed".' },
]

export function LandingPage() {
  const navigate = useNavigate()

  return (
    <>
      <PublicTopNav />

      <section id="home" className="landing-hero">
        <div className="landing-hero-inner">
          <div className="landing-copy">
            <div className="pill">Cool Purple Design • Dynamic Routing • Role Controlled</div>
            <h1 className="landing-title">Modern Issue Management Dashboard</h1>
            <p className="landing-subtitle">
              Fully integrated react codebase connecting gateway services directly with Spring Boot backends and databases.
            </p>
            <div className="landing-cta">
              <Button onClick={() => navigate('/signup')}>Get Started</Button>
              <Button variant="secondary" onClick={() => navigate('/login')}>
                Explore Dashboard
              </Button>
            </div>
            <div className="landing-meta">
              <span>FastAPI Gateway</span>
              <span>Spring Boot Backend</span>
              <span>PostgreSQL</span>
            </div>
          </div>

          <div className="landing-visual" aria-hidden="true">
            <div className="glow" />
            <div style={{
              background: 'linear-gradient(135deg, #7c3aed, #4c1d95)',
              padding: '60px 40px',
              borderRadius: '24px',
              color: '#ffffff',
              boxShadow: '0 20px 40px rgba(109, 40, 217, 0.25)',
              textAlign: 'center',
              fontWeight: 800
            }}>
              <div style={{ fontSize: '72px', margin: 0 }}>📊</div>
              <div style={{ fontSize: '24px', marginTop: '10px' }}>IssueFlow Workspace</div>
              <div style={{ opacity: 0.8, fontSize: '13px', marginTop: '6px', fontWeight: 600 }}>Click Login or Signup to Demo</div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="landing-section">
        <div className="public-nav-inner" style={{ flexDirection: 'column', alignItems: 'flex-start', paddingLeft: 0, paddingRight: 0, marginBottom: '24px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 900, margin: 0 }}>System Core Features</h2>
          <p className="muted" style={{ margin: '4px 0 0' }}>Everything you need for grading, deployment, and daily task management.</p>
        </div>

        <div className="grid-3" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {features.map((f) => (
            <Card key={f.title}>
              <CardHeader>
                <CardTitle>{f.title}</CardTitle>
              </CardHeader>
              <CardBody style={{ fontSize: '14px', opacity: 0.85 }}>{f.desc}</CardBody>
            </Card>
          ))}
        </div>
      </section>

      <section id="about" className="landing-section" style={{ paddingBottom: '80px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="public-nav-inner" style={{ flexDirection: 'column', alignItems: 'flex-start', paddingLeft: 0, paddingRight: 0, marginBottom: '16px' }}>
            <h2 style={{ fontSize: '28px', fontWeight: 900, margin: 0 }}>About This App</h2>
          </div>
          <Card>
            <CardBody style={{ lineHeight: '160%', fontSize: '15px' }}>
              This application provides a complete, modern workspace for software development tracking, allowing seamless issue reports, reassignments, comments, and role-based privileges control.
            </CardBody>
          </Card>
        </div>
      </section>

      <footer id="contact" style={{ borderTop: '1px solid rgba(109, 40, 217, 0.1)', padding: '40px 24px', background: 'rgba(255, 255, 255, 0.5)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <div style={{ fontWeight: 900, fontSize: '18px' }}>IssueFlow<span style={{ color: '#7c3aed' }}>.</span></div>
            <div className="muted" style={{ marginTop: '4px' }}>Modern software development trackings.</div>
          </div>
          <div style={{ display: 'flex', gap: '40px' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '8px' }}>API Gateway</div>
              <div className="muted">localhost:8000</div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '8px' }}>Quick links</div>
              <Link to="/login" style={{ color: '#7c3aed', fontWeight: 700, display: 'block', fontSize: '14px' }}>Login</Link>
              <Link to="/signup" style={{ color: '#7c3aed', fontWeight: 700, display: 'block', fontSize: '14px', marginTop: '4px' }}>Register</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
