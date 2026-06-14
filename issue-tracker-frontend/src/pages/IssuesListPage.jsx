import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Input, Label, Select } from '../components/ui/Field.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { issuesApi } from '../api/issuesApi.js'
import { toneForPriority, toneForStatus } from '../utils/tone.js'
import { assigneeName, formatIssueId } from '../utils/issueFormat.js'
import { readLocalIssues, removeLocalIssue } from '../utils/localIssuesStore.js'

export function IssuesListPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('ALL')
  const [priority, setPriority] = useState('ALL')
  const [sort, setSort] = useState('DATE_DESC')
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    async function load() {
      setLoading(true)
      try {
        const [apiIssues, localIssues] = await Promise.all([
          issuesApi.list().catch(() => []),
          Promise.resolve(readLocalIssues()),
        ])
        if (!alive) return
        const a = Array.isArray(apiIssues) ? apiIssues : []
        const l = Array.isArray(localIssues) ? localIssues : []
        // Merge local issues first so user sees them immediately.
        setIssues([...l, ...a])
      } catch (e) {
        console.error(e)
        if (alive) setIssues(readLocalIssues())
      } finally {
        if (alive) setLoading(false)
      }
    }
    load()
    return () => {
      alive = false
    }
  }, [])

  const rows = useMemo(() => {
    let items = [...issues]
    if (query) {
      const q = query.toLowerCase()
      items = items.filter((i) => {
        const idText = formatIssueId(i.id).toLowerCase()
        const titleText = (i.title || '').toLowerCase()
        return idText.includes(q) || titleText.includes(q)
      })
    }
    if (status !== 'ALL') items = items.filter((i) => i.status === status)
    if (priority !== 'ALL') items = items.filter((i) => i.priority === priority)

    items.sort((a, b) => {
      const aDate = a.createdAt ? String(a.createdAt) : ''
      const bDate = b.createdAt ? String(b.createdAt) : ''
      if (sort === 'DATE_ASC') return aDate.localeCompare(bDate)
      if (sort === 'DATE_DESC') return bDate.localeCompare(aDate)
      if (sort === 'PRIORITY') return String(a.priority).localeCompare(String(b.priority))
      return 0
    })

    return items
  }, [issues, priority, query, sort, status])

  return (
    <div className="stack">
      <Card>
        <CardHeader className="row-between">
          <CardTitle>Issue List</CardTitle>
          <Button onClick={() => navigate('/app/issues/new')}>
            <Plus size={18} /> Create Issue
          </Button>
        </CardHeader>
        <CardBody>
          {loading ? <div className="muted" style={{ marginBottom: 12 }}>Loading…</div> : null}
          <div className="filters">
            <div className="field">
              <Label>Search</Label>
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by ID or Title" />
            </div>
            <div className="field">
              <Label>Status</Label>
              <Select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="ALL">All</option>
                <option value="OPEN">Open</option>
                <option value="PENDING">Pending</option>
                <option value="CLOSED">Closed</option>
              </Select>
            </div>
            <div className="field">
              <Label>Priority</Label>
              <Select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="ALL">All</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </Select>
            </div>
            <div className="field">
              <Label>Sort</Label>
              <Select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="DATE_DESC">Newest first</option>
                <option value="DATE_ASC">Oldest first</option>
                <option value="PRIORITY">Priority</option>
              </Select>
            </div>
          </div>

          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Issue ID</th>
                  <th>Title</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Assigned To</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((i) => (
                  <tr key={i.id} onClick={() => navigate(`/app/issues/${i.id}`)} className="row-click">
                    <td className="mono">{formatIssueId(i.id)}</td>
                    <td>{i.title}</td>
                    <td>
                      <Badge tone={toneForPriority(i.priority)}>{i.priority}</Badge>
                    </td>
                    <td>
                      <Badge tone={toneForStatus(i.status)}>{i.status}</Badge>
                    </td>
                    <td>{assigneeName(i) || '-'}</td>
                    <td className="mono">{i.createdAt ? String(i.createdAt).slice(0, 19).replace('T', ' ') : '-'}</td>
                    <td style={{ width: 1 }} onClick={(e) => e.stopPropagation()}>
                      <Button
                        variant="ghost"
                        title="Delete"
                        onClick={async () => {
                          if (!confirm('Delete this issue?')) return
                          try {
                            const isLocal = String(i.id).startsWith('local-')
                            if (isLocal) {
                              removeLocalIssue(i.id)
                            } else {
                              await issuesApi.remove(i.id)
                            }
                            setIssues((prev) => prev.filter((x) => String(x.id) !== String(i.id)))
                            toast.success('Issue deleted')
                          } catch (err) {
                            console.error(err)
                            toast.error('Failed to delete')
                          }
                        }}
                      >
                        <Trash2 size={18} />
                      </Button>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="muted center" style={{ padding: 18 }}>
                      {loading ? 'Loading…' : 'No issues found.'}
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}
