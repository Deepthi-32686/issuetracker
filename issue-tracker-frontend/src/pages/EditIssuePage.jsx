import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Input, Label, Select, Textarea } from '../components/ui/Field.jsx'
import { issuesApi } from '../api/issuesApi.js'

export function EditIssuePage() {
  const { issueId } = useParams()
  const navigate = useNavigate()
  const [issue, setIssue] = useState(null)
  const [loading, setLoading] = useState(true)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('MEDIUM')
  const [status, setStatus] = useState('OPEN')
  const [assignedTo, setAssignedTo] = useState('Aarav')

  useEffect(() => {
    let alive = true
    async function load() {
      setLoading(true)
      try {
        const data = await issuesApi.get(issueId)
        if (!alive) return
        setIssue(data)
        setTitle(data?.title || '')
        setDescription(data?.description || '')
        setPriority(data?.priority || 'MEDIUM')
        setStatus(data?.status || 'OPEN')
      } catch (e) {
        console.error(e)
        if (alive) setIssue(null)
      } finally {
        if (alive) setLoading(false)
      }
    }
    load()
    return () => {
      alive = false
    }
  }, [issueId])

  if (loading) {
    return (
      <Card>
        <CardBody>
          <div className="muted">Loading…</div>
        </CardBody>
      </Card>
    )
  }

  if (!issue) {
    return (
      <Card>
        <CardBody>
          <div className="muted">Issue not found.</div>
          <Button
            variant="secondary"
            onClick={() => navigate('/app/issues')}
            style={{ marginTop: 12 }}
          >
            Back to list
          </Button>
        </CardBody>
      </Card>
    )
  }

  async function onSubmit(e) {
    e.preventDefault()
    try {
      await issuesApi.update(issue.id, {
        title,
        description,
        priority,
        status,
        category: issue.category,
        assigneeId: issue.assignee?.id ?? null,
      })
      toast.success('Issue Updated Successfully')
      navigate(`/app/issues/${issue.id}`)
    } catch (err) {
      console.error(err)
      toast.error('Failed to update issue')
    }
  }

  return (
    <div className="stack">
      <Card>
        <CardHeader>
          <CardTitle>Edit / Update Issue</CardTitle>
          <div className="muted">Allows modification of issue data.</div>
        </CardHeader>
        <CardBody>
          <form className="form grid-2" onSubmit={onSubmit}>
            <div className="field span-2">
              <Label>Title</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>

            <div className="field span-2">
              <Label>Description</Label>
              <Textarea
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <Label>Change status</Label>
              <Select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value)
                  if (e.target.value === 'CLOSED') toast.success('Ticket Closed')
                  else toast.success('Status Updated Successfully')
                }}
              >
                <option value="OPEN">OPEN</option>
                <option value="PENDING">PENDING</option>
                <option value="CLOSED">CLOSED</option>
              </Select>
            </div>

            <div className="field">
              <Label>Update priority</Label>
              <Select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="HIGH">HIGH</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="LOW">LOW</option>
              </Select>
            </div>

            <div className="field">
              <Label>Reassign issue</Label>
              <Select
                value={assignedTo}
                onChange={(e) => {
                  setAssignedTo(e.target.value)
                  toast.success('Issue Assigned Successfully')
                }}
              >
                <option value="Aarav">Aarav</option>
                <option value="Sana">Sana</option>
                <option value="Rahul">Rahul</option>
                <option value="Neha">Neha</option>
              </Select>
            </div>

            <div className="field">
              <Label>Add comments</Label>
              <Input
                placeholder="Write a quick note…"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    toast.success('New Comment Added')
                    e.currentTarget.value = ''
                  }
                }}
              />
            </div>

            <div className="span-2 row-between">
              <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
                Cancel
              </Button>
              <Button type="submit">Save changes</Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  )
}
