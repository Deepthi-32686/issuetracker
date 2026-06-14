import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../auth/AuthProvider.jsx'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Input, Label } from '../components/ui/Field.jsx'

export function LoginPage() {
  const { login } = useAuth()

  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const from = location.state?.from?.pathname || '/app/dashboard'

  async function onSubmit(e) {
    e.preventDefault()
    setLoading(true)

    try {
      await login({ email, password })
      navigate(from, { replace: true })
    } catch (err) {
      console.error(err)

      toast.error(
        err.response?.data?.message ||
        err.message ||
        'Invalid email or password.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-wrap">
      <Card className="auth-card">
        <CardHeader style={{ textAlign: 'center' }}>
          <CardTitle
            style={{
              display: 'block',
              fontSize: '24px',
              fontWeight: 900,
            }}
          >
            Login Workspace
          </CardTitle>

          <div
            className="muted"
            style={{ marginTop: '6px' }}
          >
            Login using your registered account.
          </div>
        </CardHeader>

        <CardBody>
          <form className="form" onSubmit={onSubmit}>
            <div className="field">
              <Label>Email Address</Label>

              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="field">
              <Label>Password</Label>

              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              style={{ marginTop: '8px' }}
            >
              {loading
                ? 'Validating Account...'
                : 'Access Workspace'}
            </Button>
          </form>

          <div
            className="muted center"
            style={{ marginTop: '16px' }}
          >
            Don't have an account?{' '}
            <Link
              to="/signup"
              style={{
                color: '#7c3aed',
                fontWeight: 700,
              }}
            >
              Signup / Register
            </Link>
          </div>

        </CardBody>
      </Card>
    </div>
  )
}