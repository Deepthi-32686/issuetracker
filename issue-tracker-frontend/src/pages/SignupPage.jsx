import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../auth/AuthProvider.jsx'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Input, Label, Select } from '../components/ui/Field.jsx'

export function SignupPage() {
  const { signup } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('USER')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)

  const canSubmit = useMemo(() => password && password === confirm, [confirm, password])

  async function onSubmit(e) {
    e.preventDefault()
    if (!canSubmit) {
      toast.error('Passwords do not match')
      return
    }
    setLoading(true)
    try {
      await signup({ name, email, password, role })
      navigate('/app/dashboard', { replace: true })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-wrap">
      <Card className="auth-card">
        <CardHeader>
          <CardTitle>Signup / Registration</CardTitle>
          <div className="muted">
            The signup page enables new users to register and access the issue management system.
          </div>
        </CardHeader>

        <CardBody>
          <form className="form" onSubmit={onSubmit}>
            <div className="field">
              <Label>Full name</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="field">
              <Label>Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="field">
              <Label>Role selection</Label>
              <Select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="USER">User</option>
                <option value="MANAGER">Manager</option>
                <option value="ADMIN">Admin</option>
              </Select>
            </div>
            <div className="field">
              <Label>Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <Label>Confirm password</Label>
              <Input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />
            </div>

            <Button type="submit" disabled={loading || !canSubmit}>
              {loading ? 'Creating…' : 'Create account'}
            </Button>

            <div className="muted center">
              Already have an account? <Link to="/login">Login</Link>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  )
}

