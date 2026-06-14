import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Input, Label, Select, Textarea } from '../components/ui/Field.jsx'
import { issuesApi } from '../api/issuesApi.js'
import { usersApi } from '../api/usersApi.js'
import { useAuth } from '../auth/AuthProvider.jsx'

export function CreateIssuePage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const isStaff = user?.role === 'ADMIN' || user?.role === 'MANAGER'

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('MEDIUM')
  const [category, setCategory] = useState('UI')
  const [selectedAssigneeId, setSelectedAssigneeId] = useState('')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function loadUsers() {
      try {
        const list = await usersApi.list()
        setUsers(Array.isArray(list) ? list : [])
      } catch (err) {
        console.warn('Failed to load users list', err)
      }
    }
    loadUsers()
  }, [])

  async function onSubmit(e) {
    e.preventDefault()
    setLoading(true)
    
    // Find assignee details
    const selectedUser = users.find((u) => String(u.id) === String(selectedAssigneeId))

    const payload = {
      title,
      description,
      priority,
      category,
      status: 'OPEN',
      assigneeId: selectedUser ? selectedUser.id : null,
    }

    try {
      await issuesApi.create(payload)
      toast.success('Ticket created successfully!')
      navigate('/app/issues')
    } catch (err) {
      console.error(err)
      toast.error('Failed to submit ticket.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="stack">
      <Card>
        <CardHeader>
          <CardTitle>Create Tech Ticket</CardTitle>
          <div className="muted">
            Report bugs, performance bottlenecks, or feature requests.
          </div>
        </CardHeader>
        <CardBody>
          <form className="form grid-2" onSubmit={onSubmit}>
            <div className="field span-2">
              <Label>Ticket Title</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Brief summary of the defect"
                required
              />
            </div>

            <div className="field span-2">
              <Label>Description Details</Label>
              <Textarea
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Include steps to reproduce, console warnings, or error dumps"
                required
              />
            </div>

            <div className="field">
              <Label>Priority Level</Label>
              <Select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="HIGH">HIGH (Urgent fixes)</option>
                <option value="MEDIUM">MEDIUM (Standard backlog)</option>
                <option value="LOW">LOW (Trivial requests)</option>
              </Select>
            </div>

            <div className="field">
              <Label>Problem Category</Label>
              <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="UI">UI / Styling</option>
                <option value="Auth">Authentication / Routes</option>
                <option value="Performance">Performance / Speed</option>
                <option value="Upload">Upload / Attachments</option>
                <option value="Other">Other / General</option>
              </Select>
            </div>

            <div className="field">
              <Label>File Upload (Optional)</Label>
              <Input type="file" />
            </div>

            {isStaff ? (
              <div className="field">
                <Label>Assign Member (Staff Option)</Label>
                <Select
                  value={selectedAssigneeId}
                  onChange={(e) => setSelectedAssigneeId(e.target.value)}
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
            ) : (
              <div className="field">
                <Label>Assignee Assigned</Label>
                <Input value="Unassigned (Pending Manager Review)" disabled />
              </div>
            )}

            <div className="span-2 row-between" style={{ marginTop: '10px' }}>
              <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? 'Submitting…' : 'Submit Ticket'}
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  )
}
