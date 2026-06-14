import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../auth/AuthProvider.jsx'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Input, Label } from '../components/ui/Field.jsx'

export function SignupPage() {
  const { signup } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)

  const isPasswordMatch = useMemo(
    () => password === confirm,
    [confirm, password]
  )

  async function onSubmit(e) {
    e.preventDefault()

    if (!isPasswordMatch) {
      toast.error('Passwords do not match')
      return
    }

    setLoading(true)

    try {
      await signup({
        name,
        email,
        password,
        role: 'USER',
      })

      navigate('/app/dashboard', { replace: true })
    } catch (err) {
      console.error(err)
      toast.error(
        err.response?.data?.message ||
          err.message ||
          'Signup failed.'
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
            Create Account
          </CardTitle>
        </CardHeader>

        <CardBody>
          <form className="form" onSubmit={onSubmit}>
            <div className="field">
              <Label>Full Name</Label>
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Rahul Kumar"
                required
              />
            </div>

            <div className="field">
              <Label>Email Address</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="rahul@example.com"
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

            <div className="field">
              <Label>Confirm Password</Label>
              <Input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="••••••••"
                required
              />

              {confirm && !isPasswordMatch && (
                <span
                  style={{
                    fontSize: '11px',
                    color: '#dc2626',
                    fontWeight: 700,
                  }}
                >
                  Passwords do not match
                </span>
              )}
            </div>

            <Button
              type="submit"
              disabled={
                loading ||
                !name ||
                !email ||
                !password ||
                !isPasswordMatch
              }
              style={{ marginTop: '8px' }}
            >
              {loading ? 'Creating Account…' : 'Register Account'}
            </Button>
          </form>

          <div
            className="muted center"
            style={{ marginTop: '16px' }}
          >
            Already have an account?{' '}
            <Link
              to="/login"
              style={{
                color: '#7c3aed',
                fontWeight: 700,
              }}
            >
              Login
            </Link>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}