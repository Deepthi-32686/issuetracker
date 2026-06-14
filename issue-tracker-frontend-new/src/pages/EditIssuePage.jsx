import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Input, Label, Select, Textarea } from '../components/ui/Field.jsx'
import { issuesApi } from '../api/issuesApi.js'
import { usersApi } from '../api/usersApi.js'
import { useAuth } from '../auth/AuthProvider.jsx'

export function EditIssuePage() {
  const { issueId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const isStaff = user?.role === 'ADMIN' || user?.role === 'MANAGER'

  const [issue, setIssue] = useState(null)
  const [loading, setLoading] = useState(true)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('MEDIUM')
  const [status, setStatus] = useState('OPEN')
  const [selectedAssigneeId, setSelectedAssigneeId] = useState('')
  const [users, setUsers] = useState([])
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    let alive = true
    async function loadData() {
      setLoading(true)
      try {
        const finalIssue = await issuesApi.get(issueId).catch(() => null)
        const userList = await usersApi.list().catch(() => [])

        if (!alive) return

        setIssue(finalIssue)
        if (finalIssue) {
          setTitle(finalIssue.title || '')
          setDescription(finalIssue.description || '')
          setPriority(finalIssue.priority || 'MEDIUM')
          setStatus(finalIssue.status || 'OPEN')
          setSelectedAssigneeId(finalIssue.assignee?.id ?? '')
        }

        setUsers(Array.isArray(userList) ? userList : [])
      } catch (err) {
        console.error(err)
      } finally {
        if (alive) setLoading(false)
      }
    }
    loadData()
    return () => {
      alive = false
    }
  }, [issueId])

  if (loading) {
    return (
      <Card>
        <CardBody>
          <div className="muted">Loading details…</div>
        </CardBody>
      </Card>
    )
  }

  if (!issue) {
    return (
      <Card>
        <CardBody>
          <div className="muted font-bold">Issue record not found.</div>
          <Button variant="secondary" onClick={() => navigate('/app/issues')} style={{ marginTop: '12px' }}>
            Back to list
          </Button>
        </CardBody>
      </Card>
    )
  }

  async function onSubmit(e) {
    e.preventDefault()
    setUpdating(true)

    const selectedUser = users.find((u) => String(u.id) === String(selectedAssigneeId))

    const payload = {
      title,
      description,
      priority,
      status,
      category: issue.category || 'General',
      assigneeId: selectedUser ? selectedUser.id : null,
    }

    try {
      await issuesApi.update(issue.id, payload)
      toast.success('Ticket updated successfully!')
      navigate(`/app/issues/${issue.id}`)
    } catch (err) {
      console.error(err)
      toast.error('Failed to save changes.')
    } finally {
      setUpdating(false)
    }
  }

  return (
    <div className="stack">
      <Card>
        <CardHeader>
          <CardTitle>Edit Ticket details</CardTitle>
          <div className="muted">Modify parameters or reassign ownership of the issue.</div>
        </CardHeader>
        <CardBody>
          <form className="form grid-2" onSubmit={onSubmit}>
            <div className="field span-2">
              <Label>Ticket Title</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="field span-2">
              <Label>Description Details</Label>
              <Textarea
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <Label>Status State</Label>
              <Select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="OPEN">OPEN</option>
                <option value="PENDING">PENDING</option>
                <option value="CLOSED">CLOSED</option>
              </Select>
            </div>

            <div className="field">
              <Label>Priority Level</Label>
              <Select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="HIGH">HIGH</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="LOW">LOW</option>
              </Select>
            </div>

            <div className="field">
              <Label>Category</Label>
              <Input value={issue.category || 'General'} disabled />
            </div>

            <div className="field">
              <Label>Assignee (Staff reassignment)</Label>
              <Select
                value={selectedAssigneeId}
                onChange={(e) => setSelectedAssigneeId(e.target.value)}
                disabled={!isStaff}
              >
                <option value="">Unassigned</option>
                {users
                  .filter((u) => u.role === 'USER')
                  .map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
              </Select>
            </div>

            <div className="span-2 row-between" style={{ marginTop: '12px' }}>
              <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
                Cancel
              </Button>
              <Button type="submit" disabled={updating}>
                {updating ? 'Saving…' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  )
}
