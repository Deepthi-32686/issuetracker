import { useNavigate } from 'react-router-dom'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Button } from '../components/ui/Button.jsx'

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: '100vh', padding: '24px' }}>
      <Card style={{ width: 'min(440px, 100%)', textAlign: 'center' }}>
        <CardHeader>
          <CardTitle style={{ display: 'block', fontSize: '32px', color: '#6d28d9', fontWeight: 900 }}>
            404
          </CardTitle>
          <div style={{ fontWeight: 800, marginTop: '8px', fontSize: '18px' }}>Page Not Found</div>
        </CardHeader>
        <CardBody>
          <div className="muted" style={{ marginBottom: '20px' }}>
            The requested workspace path does not exist. Check route links or log back in.
          </div>
          <Button onClick={() => navigate('/app/dashboard')}>
            Back to Dashboard
          </Button>
        </CardBody>
      </Card>
    </div>
  )
}
