import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Pencil, Trash2 } from 'lucide-react'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { Button } from '../components/ui/Button.jsx'
import { Input, Label, Select, Textarea } from '../components/ui/Field.jsx'
import { issuesApi } from '../api/issuesApi.js'
import { useAuth } from '../auth/AuthProvider.jsx'
import { toneForPriority, toneForStatus } from '../utils/tone.js'
import { assigneeName, formatIssueId } from '../utils/issueFormat.js'

export function IssueDetailsPage() {
  const { issueId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [issue, setIssue] = useState(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('OPEN')
  const [newComment, setNewComment] = useState('')
  const [postingComment, setPostingComment] = useState(false)

  async function loadIssue() {
    setLoading(true)
    try {
      const data = await issuesApi.get(issueId).catch(() => null)
      setIssue(data)
      if (data) {
        setStatus(data.status || 'OPEN')
      }
    } catch (err) {
      console.error(err)
      toast.error('Failed to load ticket details.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadIssue()
  }, [issueId])

  const comments = useMemo(() => {
    if (!issue || !Array.isArray(issue.comments)) return []
    return issue.comments
  }, [issue])

  // Permissions helpers
  const canEdit = useMemo(() => {
    if (!user || !issue) return false
    return user.role === 'ADMIN' || user.role === 'MANAGER' || String(issue.reporter?.id) === String(user.id)
  }, [user, issue])

  const canDelete = useMemo(() => {
    if (!user || !issue) return false
    return user.role === 'ADMIN' || String(issue.reporter?.id) === String(user.id)
  }, [user, issue])

  const priorityClass = useMemo(() => {
    if (!issue) return ''
    return issue.priority === 'HIGH' ? 'priority-border-high' : issue.priority === 'MEDIUM' ? 'priority-border-medium' : 'priority-border-low'
  }, [issue])

  async function handleStatusChange(e) {
    const nextStatus = e.target.value
    setStatus(nextStatus)
    try {
      const updated = await issuesApi.update(issue.id, { status: nextStatus })
      setIssue(updated)
      toast.success('Status updated successfully!')
    } catch (err) {
      console.error(err)
      toast.error('Failed to update status.')
    }
  }

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this ticket?')) return
    try {
      await issuesApi.remove(issue.id)
      toast.success('Ticket deleted.')
      navigate('/app/issues')
    } catch (err) {
      console.error(err)
      toast.error('Failed to delete ticket.')
    }
  }

  async function handleAddComment(e) {
    e.preventDefault()
    if (!newComment.trim()) return
    setPostingComment(true)

    try {
      await issuesApi.addComment(issue.id, { text: newComment })
      setNewComment('')
      toast.success('Comment added!')
      loadIssue()
    } catch (err) {
      console.error(err)
      toast.error('Failed to add comment.')
    } finally {
      setPostingComment(false)
    }
  }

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

  return (
    <div className="stack">
      {/* Details Box */}
      <Card className={priorityClass}>
        <CardHeader className="row-between">
          <div>
            <CardTitle>
              {formatIssueId(issue.id)} • {issue.title}
            </CardTitle>
            <div className="muted" style={{ marginTop: '4px' }}>
              Category: <strong>{issue.category || 'General'}</strong>
            </div>
          </div>
          <div className="row">
            {canEdit && (
              <Button variant="secondary" onClick={() => navigate(`/app/issues/${issue.id}/edit`)}>
                <Pencil size={15} /> Edit
              </Button>
            )}
            {canDelete && (
              <Button variant="secondary" onClick={handleDelete}>
                <Trash2 size={15} style={{ color: '#dc2626' }} /> Delete
              </Button>
            )}
          </div>
        </CardHeader>
        <CardBody>
          <div className="grid-4" style={{ marginBottom: '20px' }}>
            <div className="info-box">
              <div className="muted" style={{ fontSize: '11px', fontWeight: 700 }}>Priority</div>
              <div className="val">
                <Badge tone={toneForPriority(issue.priority)}>{issue.priority}</Badge>
              </div>
            </div>
            <div className="info-box">
              <div className="muted" style={{ fontSize: '11px', fontWeight: 700 }}>Status</div>
              <div className="val">
                <Badge tone={toneForStatus(status)}>{status}</Badge>
              </div>
            </div>
            <div className="info-box">
              <div className="muted" style={{ fontSize: '11px', fontWeight: 700 }}>Assigned to</div>
              <div className="val" style={{ fontWeight: 800 }}>{assigneeName(issue)}</div>
            </div>
            <div className="info-box">
              <div className="muted" style={{ fontSize: '11px', fontWeight: 700 }}>Created Date</div>
              <div className="val mono" style={{ fontSize: '13px' }}>
                {issue.createdAt ? String(issue.createdAt).slice(0, 19).replace('T', ' ') : '-'}
              </div>
            </div>
          </div>

          <div className="field">
            <Label>Detailed Ticket Information</Label>
            <Textarea value={issue.description} rows={4} readOnly style={{ background: '#f8fafc' }} />
          </div>

          <div className="grid-2" style={{ marginTop: '20px' }}>
            {canEdit ? (
              <div className="field">
                <Label>Quick Status Transition</Label>
                <Select value={status} onChange={handleStatusChange}>
                  <option value="OPEN">OPEN</option>
                  <option value="PENDING">PENDING</option>
                  <option value="CLOSED">CLOSED</option>
                </Select>
              </div>
            ) : (
              <div className="field">
                <Label>Status State</Label>
                <Input value={status} disabled />
              </div>
            )}
            <div className="field">
              <Label>Reporter Profile</Label>
              <div style={{
                padding: '12px',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                background: 'rgba(109, 40, 217, 0.04)',
                fontSize: '13px'
              }}>
                • <strong>Name</strong>: {issue.reporter?.name || 'Unknown'}<br />
                • <strong>Email</strong>: {issue.reporter?.email || 'No email'}
              </div>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Comments Box */}
      <Card>
        <CardHeader>
          <CardTitle>Comments & Discussion Logs</CardTitle>
        </CardHeader>
        <CardBody>
          <div className="comments" style={{ marginBottom: '20px' }}>
            {comments.map((c) => {
              const name = c.user?.name || c.by || c.user?.email || 'Team member'
              const date = c.createdAt ? String(c.createdAt).slice(0, 19).replace('T', ' ') : c.at || ''
              return (
                <div key={c.id} className="comment">
                  <div className="comment-head">
                    <strong style={{ color: '#6d28d9' }}>{name}</strong>
                    <span className="muted mono">{date}</span>
                  </div>
                  <div style={{ marginTop: '8px', fontSize: '14px', lineHeight: '150%' }}>{c.text}</div>
                </div>
              )
            })}
            {comments.length === 0 && (
              <div className="muted center" style={{ padding: '20px' }}>
                No developer comments log yet. Submit one below.
              </div>
            )}
          </div>

          <div className="divider" />

          <form className="row" onSubmit={handleAddComment}>
            <Input
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Leave comment details…"
              disabled={postingComment}
              required
            />
            <Button type="submit" disabled={postingComment || !newComment.trim()}>
              {postingComment ? 'Posting…' : 'Comment'}
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  )
}
