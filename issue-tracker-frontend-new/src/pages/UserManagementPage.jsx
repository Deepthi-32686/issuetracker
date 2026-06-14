import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Trash2, UserPlus } from 'lucide-react'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { Input, Label, Select } from '../components/ui/Field.jsx'
import { usersApi } from '../api/usersApi.js'

export function UserManagementPage() {
  const [users, setUsers] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('USER')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  async function loadUsers() {
    setLoading(true)
    try {
      const list = await usersApi.list()
      setUsers(Array.isArray(list) ? list : [])
    } catch (err) {
      console.warn('Failed to load users list', err)
      setUsers([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  async function handleAddUser(e) {
    e.preventDefault()
    setSubmitting(true)
    const payload = {
      name,
      email,
      role,
      password: password || '125',
    }

    try {
      await usersApi.create(payload)
      toast.success('Member registered successfully!')
      setName('')
      setEmail('')
      setPassword('')
      setRole('USER')
      loadUsers()
    } catch (err) {
      console.error(err)
      toast.error('Failed to create user record.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleToggleStatus(u) {
    const nextActive = !u.active
    try {
      await usersApi.update(u.id, {
        name: u.name,
        email: u.email,
        role: u.role,
        active: nextActive,
      })
      toast.success(nextActive ? 'Account activated successfully!' : 'Account deactivated successfully!')
      loadUsers()
    } catch (err) {
      console.error(err)
      toast.error('Failed to modify account state.')
    }
  }

  async function handleDelete(id) {
    if (!confirm('Are you sure you want to delete this user?')) return
    try {
      await usersApi.remove(id)
      toast.success('User deleted.')
      loadUsers()
    } catch (err) {
      console.error(err)
      toast.error('Failed to delete user.')
    }
  }

  return (
    <div className="stack">
      <Card>
        <CardHeader>
          <CardTitle>User Directory Management</CardTitle>
          <div className="muted">
            Manage registrations, credentials, roles permissions, and toggle account states.
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <UserPlus size={18} style={{ marginRight: '8px' }} />
            Register User Account
          </CardTitle>
        </CardHeader>
        <CardBody>
          <form className="form grid-2" onSubmit={handleAddUser}>
            <div className="field">
              <Label>Full Name</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Neha Dev"
                required
              />
            </div>
            <div className="field">
              <Label>Email Address</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="neha@example.com"
                required
              />
            </div>
            <div className="field">
              <Label>Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="125"
                required
              />
            </div>
            <div className="field">
              <Label>Role permission</Label>
              <Select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="USER">USER</option>
                <option value="MANAGER">MANAGER</option>
                <option value="ADMIN">ADMIN</option>
              </Select>
            </div>
            <div className="field span-2" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
              <Button type="submit" disabled={submitting}>
                {submitting ? 'Creating…' : 'Register User'}
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Registered Directory</CardTitle>
        </CardHeader>
        <CardBody>
          {loading && <div className="muted" style={{ marginBottom: '12px' }}>Querying directory…</div>}
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: '80px' }}>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>System Role</th>
                  <th>Account Status</th>
                  <th style={{ width: '50px' }}></th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="mono" style={{ fontWeight: 800 }}>U-{String(u.id).padStart(2, '0')}</td>
                    <td style={{ fontWeight: 700 }}>{u.name}</td>
                    <td className="mono" style={{ fontSize: '13px' }}>{u.email}</td>
                    <td>
                      <Badge
                        tone={
                          u.role === 'ADMIN'
                            ? 'info'
                            : u.role === 'MANAGER'
                            ? 'warn'
                            : 'neutral'
                        }
                      >
                        {u.role}
                      </Badge>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="linklike"
                        onClick={() => handleToggleStatus(u)}
                        title="Click to toggle status"
                      >
                        <Badge tone={u.active ? 'success' : 'danger'}>
                          {u.active ? 'Active' : 'Deactivated'}
                        </Badge>
                      </button>
                    </td>
                    <td>
                      <Button
                        variant="ghost"
                        onClick={() => handleDelete(u.id)}
                        title="Delete user"
                        style={{ padding: '6px' }}
                      >
                        <Trash2 size={16} style={{ color: '#dc2626' }} />
                      </Button>
                    </td>
                  </tr>
                ))}
                {!loading && users.length === 0 && (
                  <tr>
                    <td colSpan={6} className="muted center" style={{ padding: '20px' }}>
                      No user accounts found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}
