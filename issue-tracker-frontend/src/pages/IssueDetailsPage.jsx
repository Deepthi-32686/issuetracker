import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Pencil, Trash2 } from 'lucide-react'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { Button } from '../components/ui/Button.jsx'
import { Input, Label, Select, Textarea } from '../components/ui/Field.jsx'
import { issuesApi } from '../api/issuesApi.js'
import { notesApi } from '../api/notesApi.js'
import { toneForPriority, toneForStatus } from '../utils/tone.js'
import { assigneeName, formatIssueId } from '../utils/issueFormat.js'

export function IssueDetailsPage() {
  const { issueId } = useParams()
  const navigate = useNavigate()

  const [issue, setIssue] = useState(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('OPEN')
  const [newComment, setNewComment] = useState('')
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')
  const [editingNoteId, setEditingNoteId] = useState(null)
  const [editingNoteContent, setEditingNoteContent] = useState('')
  const { user } = useAuth()

  useEffect(() => {
    let alive = true
    async function load() {
      setLoading(true)
      try {
        const data = await issuesApi.get(issueId)
        if (!alive) return
        setIssue(data)
        setStatus(data?.status || 'OPEN')

        try {
          const notesData = await notesApi.getNotes(issueId)
          if (alive) setNotes(notesData)
        } catch (ne) {
          console.error('Failed to load notes:', ne)
        }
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

  const comments = useMemo(() => {
    const list = issue?.comments
    if (!Array.isArray(list)) return []
    return list
  }, [issue])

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
          <Button variant="secondary" onClick={() => navigate('/app/issues')} style={{ marginTop: 12 }}>
            Back to list
          </Button>
        </CardBody>
      </Card>
    )
  }

  return (
    <div className="stack">
      <Card>
        <CardHeader className="row-between">
          <div>
            <CardTitle>
              {formatIssueId(issue.id)} • {issue.title}
            </CardTitle>
            <div className="muted">Detailed view of a selected issue.</div>
          </div>
          <div className="row" style={{ gap: 10 }}>
            <Button variant="secondary" onClick={() => navigate(`/app/issues/${issue.id}/edit`)}>
              <Pencil size={18} /> Edit
            </Button>
            <Button
              variant="secondary"
              onClick={async () => {
                if (!confirm('Delete this issue?')) return
                try {
                  await issuesApi.remove(issue.id)
                  toast.success('Issue deleted')
                  navigate('/app/issues')
                } catch (e) {
                  console.error(e)
                  toast.error('Failed to delete')
                }
              }}
            >
              <Trash2 size={18} /> Delete
            </Button>
          </div>
        </CardHeader>

        <CardBody>
          <div className="grid-2">
            <Info label="Priority">
              <Badge tone={toneForPriority(issue.priority)}>{issue.priority}</Badge>
            </Info>
            <Info label="Status">
              <Badge tone={toneForStatus(status)}>{status}</Badge>
            </Info>
            <Info label="Assigned to">{assigneeName(issue) || '-'}</Info>
            <Info label="Date">{issue.createdAt ? String(issue.createdAt).slice(0, 19).replace('T', ' ') : '-'}</Info>
            <Info label="Category">{issue.category}</Info>
          </div>

          <div className="divider" />

          <div className="field">
            <Label>Issue information</Label>
            <Textarea value={issue.description} rows={4} readOnly />
          </div>

          <div className="grid-2" style={{ marginTop: 14 }}>
            <div className="field">
              <Label>Status updates</Label>
              <Select
                value={status}
                onChange={async (e) => {
                  const next = e.target.value
                  setStatus(next)
                  try {
                    const updated = await issuesApi.update(issue.id, { ...issue, status: next })
                    setIssue(updated)
                    toast.success('Status Updated Successfully')
                  } catch (err) {
                    console.error(err)
                    toast.error('Failed to update status')
                  }
                }}
              >
                <option value="OPEN">OPEN</option>
                <option value="PENDING">PENDING</option>
                <option value="CLOSED">CLOSED</option>
              </Select>
            </div>

            <div className="field">
              <Label>Attachments</Label>
              <div className="muted">
                (Prototype) No attachments uploaded yet. Use Create/Edit page to add.
              </div>
            </div>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Comments & Activity</CardTitle>
        </CardHeader>
        <CardBody>
          <div className="comments">
            {comments.map((c) => (
              <div key={c.id} className="comment">
                <div className="comment-head">
                  <div className="mono">{c.user?.name || c.by || c.user?.email || 'User'}</div>
                  <div className="muted">{c.createdAt ? String(c.createdAt).slice(0, 19).replace('T', ' ') : c.at || ''}</div>
                </div>
                <div>{c.text}</div>
              </div>
            ))}
          </div>

          <div className="divider" />

          <form
            className="row"
            onSubmit={(e) => {
              e.preventDefault()
              if (!newComment.trim()) return
              ;(async () => {
                try {
                  await issuesApi.addComment(issue.id, { text: newComment })
                  setNewComment('')
                  const refreshed = await issuesApi.get(issue.id)
                  setIssue(refreshed)
                  toast.success('New Comment Added')
                } catch (err) {
                  console.error(err)
                  toast.error('Failed to add comment')
                }
              })()
            }}
          >
            <Input
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment…"
            />
            <Button type="submit">Add</Button>
          </form>

          <div className="muted" style={{ marginTop: 10 }}>
            Tip: For your review demo, mention notifications like “Issue Assigned Successfully” and
            “Ticket Closed”.
          </div>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Private Notes (MongoDB)</CardTitle>
        </CardHeader>
        <CardBody>
          <div className="comments">
            {notes.map((n) => (
              <div key={n._id} className="comment" style={{ borderLeft: '3px solid #6366f1' }}>
                <div className="row-between">
                  <div className="comment-head">
                    <div className="mono">{n.authorId}</div>
                    <div className="muted">{new Date(n.createdAt).toLocaleString()}</div>
                  </div>
                  <div className="row" style={{ gap: 5 }}>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setEditingNoteId(n._id)
                        setEditingNoteContent(n.content)
                      }}
                    >
                      <Pencil size={14} />
                    </Button>
                    <Button 
                      variant="secondary" 
                      onClick={async () => {
                        if (!confirm('Delete note?')) return
                        try {
                          await notesApi.deleteNote(n._id)
                          setNotes(notes.filter(note => note._id !== n._id))
                          toast.success('Note deleted')
                        } catch (err) {
                          toast.error('Failed to delete note')
                        }
                      }}
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
                {editingNoteId === n._id ? (
                  <div className="stack" style={{ marginTop: 10 }}>
                    <Textarea 
                      value={editingNoteContent} 
                      onChange={(e) => setEditingNoteContent(e.target.value)} 
                    />
                    <div className="row">
                      <Button onClick={async () => {
                        if (!editingNoteContent.trim()) return
                        try {
                          const updated = await notesApi.updateNote(n._id, { content: editingNoteContent })
                          setNotes(notes.map(note => note._id === n._id ? updated : note))
                          setEditingNoteId(null)
                          toast.success('Note updated')
                        } catch (err) {
                          toast.error('Failed to update note')
                        }
                      }}>Save</Button>
                      <Button variant="secondary" onClick={() => setEditingNoteId(null)}>Cancel</Button>
                    </div>
                  </div>
                ) : (
                  <div>{n.content}</div>
                )}
              </div>
            ))}
            {notes.length === 0 && <div className="muted">No notes yet.</div>}
          </div>

          <div className="divider" />

          <form
            className="row"
            onSubmit={async (e) => {
              e.preventDefault()
              if (!newNote.trim()) return
              try {
                const created = await notesApi.createNote(issueId, {
                  content: newNote,
                  authorId: user?.name || 'Current User'
                })
                setNotes([created, ...notes])
                setNewNote('')
                toast.success('Note added to MongoDB')
              } catch (err) {
                console.error(err)
                toast.error('Failed to add note')
              }
            }}
          >
            <Input
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Write a private note..."
            />
            <Button type="submit">Add Note</Button>
          </form>
        </CardBody>
      </Card>
    </div>
  )
}

function Info({ label, children }) {
  return (
    <div className="info">
      <div className="muted">{label}</div>
      <div>{children}</div>
    </div>
  )
}
