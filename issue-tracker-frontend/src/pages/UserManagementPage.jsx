import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Trash2, UserPlus } from 'lucide-react'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { Input, Label, Select } from '../components/ui/Field.jsx'
import { usersApi } from '../api/usersApi.js'
import { usersDb } from '../data/mockDb.js'

export function UserManagementPage() {
  const [users, setUsers] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('USER')
  const [loading, setLoading] = useState(true)
  const [isDemoMode, setIsDemoMode] = useState(false)

  const udb = usersDb()

  async function loadUsers() {
    setLoading(true)
    try {
      const data = await usersApi.list()
      setUsers(Array.isArray(data) ? data : [])
      setIsDemoMode(false)
    } catch (err) {
      console.warn('API list failed, falling back to local mock storage', err)
      setUsers(udb.list())
      setIsDemoMode(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  async function addUser(e) {
    e.preventDefault()
    const payload = {
      name,
      email,
      role,
      password: 'password123',
    }

    try {
      if (isDemoMode) {
        udb.create(payload)
        toast.success('User Added (Saved Locally)')
      } else {
        await usersApi.create(payload)
        toast.success('User Added Successfully')
      }
      setName('')
      setEmail('')
      setRole('USER')
      loadUsers()
    } catch (err) {
      console.error(err)
      toast.error('Failed to add user')
    }
  }

  async function toggleActive(u) {
    const nextActive = !u.active
    try {
      if (isDemoMode) {
        udb.update(u.id, { active: nextActive })
        toast.success(nextActive ? 'Account Activated (Local)' : 'Account Deactivated (Local)')
      } else {
        await usersApi.update(u.id, {
          name: u.name,
          email: u.email,
          role: u.role,
          active: nextActive,
        })
        toast.success(nextActive ? 'Account Activated' : 'Account Deactivated')
      }
      loadUsers()
    } catch (err) {
      console.error(err)
      toast.error('Failed to update status')
    }
  }

  async function deleteUser(id) {
    if (!confirm('Delete this user?')) return
    try {
      if (isDemoMode) {
        udb.remove(id)
        toast.success('User Deleted (Local)')
      } else {
        await usersApi.remove(id)
        toast.success('User Deleted')
      }
      loadUsers()
    } catch (err) {
      console.error(err)
      toast.error('Failed to delete user')
    }
  }

  return (
    <div className="stack">
      <Card>
        <CardHeader>
          <CardTitle>User Management (Admin)</CardTitle>
          <div className="muted">
            Admin manages users and permissions: add, delete, assign roles, activate/deactivate.{' '}
            {isDemoMode ? (
              <span className="badge badge-warn" style={{ marginLeft: 8 }}>
                Demo/Local Mode
              </span>
            ) : (
              <span className="badge badge-success" style={{ marginLeft: 8 }}>
                API Mode
              </span>
            )}
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <UserPlus size={18} style={{ marginRight: 8 }} />
            Add User
          </CardTitle>
        </CardHeader>
        <CardBody>
          <form className="form grid-2" onSubmit={addUser}>
            <div className="field">
              <Label>Name</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="field">
              <Label>Email</Label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="field">
              <Label>Role</Label>
              <Select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="USER">USER</option>
                <option value="MANAGER">MANAGER</option>
                <option value="ADMIN">ADMIN</option>
              </Select>
            </div>
            <div className="field" style={{ alignSelf: 'end' }}>
              <Button type="submit">Add user</Button>
            </div>
          </form>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
        </CardHeader>
        <CardBody>
          {loading && <div className="muted" style={{ marginBottom: 12 }}>Loading…</div>}
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="mono">{u.id}</td>
                    <td>{u.name}</td>
                    <td className="mono">{u.email}</td>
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
                        onClick={() => toggleActive(u)}
                      >
                        <Badge tone={u.active ? 'success' : 'warn'}>
                          {u.active ? 'Active' : 'Inactive'}
                        </Badge>
                      </button>
                    </td>
                    <td style={{ width: 1 }}>
                      <Button
                        variant="ghost"
                        onClick={() => deleteUser(u.id)}
                        title="Delete user"
                      >
                        <Trash2 size={18} />
                      </Button>
                    </td>
                  </tr>
                ))}
                {!loading && users.length === 0 && (
                  <tr>
                    <td colSpan={6} className="muted center" style={{ padding: 18 }}>
                      No users found.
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
