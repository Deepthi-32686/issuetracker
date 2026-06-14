import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Input, Label, Select, Textarea } from '../components/ui/Field.jsx'
import { issuesApi } from '../api/issuesApi.js'
import { addLocalIssue, removeLocalIssue } from '../utils/localIssuesStore.js'

export function CreateIssuePage() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('MEDIUM')
  const [category, setCategory] = useState('UI')
  const [assignedTo, setAssignedTo] = useState('Aarav')

  async function onSubmit(e) {
    e.preventDefault()
    // 1) Create an optimistic local issue so it shows immediately in the UI,
    // even if the backend/gateway is not running yet.
    const tempId = `local-${Date.now()}`
    addLocalIssue({
      id: tempId,
      title,
      description,
      status: 'OPEN',
      priority,
      category,
      assignedTo,
      createdAt: new Date().toISOString(),
    })

    toast.success('Issue created (saved locally)')
    navigate('/app/issues')

    try {
      // Backend accepts: title, description, priority, category, status(optional), assigneeId(optional)
      await issuesApi.create({
        title,
        description,
        priority,
        category,
        status: 'OPEN',
        // NOTE: assignedTo is a UI-only selection right now. To map to real users, we can load users and send assigneeId.
        assigneeId: null,
      })
      // If backend succeeded, remove the optimistic local issue to avoid duplicates.
      removeLocalIssue(tempId)
    } catch (err) {
      // Keep the local issue. This is expected when backend/gateway isn't ready.
      console.warn('Backend create failed; kept local issue.', err)
    }
  }

  return (
    <div className="stack">
      <Card>
        <CardHeader>
          <CardTitle>Create Issue</CardTitle>
          <div className="muted">
            Users can report technical or operational issues through a structured issue submission
            form.
          </div>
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
              <Label>Priority</Label>
              <Select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </Select>
            </div>

            <div className="field">
              <Label>Category</Label>
              <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="UI">UI</option>
                <option value="Auth">Auth</option>
                <option value="Performance">Performance</option>
                <option value="Upload">Upload</option>
                <option value="Other">Other</option>
              </Select>
            </div>

            <div className="field">
              <Label>Attachment</Label>
              <Input type="file" />
            </div>

            <div className="field">
              <Label>Assign member</Label>
              <Select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}>
                <option value="Aarav">Aarav</option>
                <option value="Sana">Sana</option>
                <option value="Rahul">Rahul</option>
                <option value="Neha">Neha</option>
              </Select>
            </div>

            <div className="span-2 row-between">
              <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
                Cancel
              </Button>
              <Button type="submit">Submit Issue</Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  )
}
