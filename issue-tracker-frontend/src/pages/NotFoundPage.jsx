import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody } from '../components/ui/Card.jsx'

export function NotFoundPage() {
  return (
    <div className="auth-wrap">
      <Card className="auth-card">
        <CardBody>
          <h2 style={{ margin: 0 }}>Page not found</h2>
          <p className="muted" style={{ marginTop: 8 }}>
            The page you are looking for does not exist.
          </p>
          <Button as={Link} to="/" style={{ marginTop: 14 }}>
            Back to Landing
          </Button>
        </CardBody>
      </Card>
    </div>
  )
}

