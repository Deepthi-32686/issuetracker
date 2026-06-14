import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Input, Label, Select } from '../components/ui/Field.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { issuesApi } from '../api/issuesApi.js'
import { useAuth } from '../auth/AuthProvider.jsx'
import { toneForPriority, toneForStatus } from '../utils/tone.js'
import { assigneeName, formatIssueId } from '../utils/issueFormat.js'

export function IssuesListPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const qParam = searchParams.get('q') || ''

  const { user } = useAuth()
  const role = user?.role || 'USER'

  const [query, setQuery] = useState(qParam)
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [priorityFilter, setPriorityFilter] = useState('ALL')
  const [sort, setSort] = useState('DATE_DESC')
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setQuery(qParam)
  }, [qParam])

  async function loadIssues() {
    setLoading(true)
    try {
      const data = await issuesApi.list()
      setIssues(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error(err)
      toast.error('Failed to load issues.')
      setIssues([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadIssues()
  }, [])

  function handleQueryChange(e) {
    const val = e.target.value
    setQuery(val)
    if (val) {
      setSearchParams({ q: val }, { replace: true })
    } else {
      setSearchParams({}, { replace: true })
    }
  }

  // Filter and sort items
  const rows = useMemo(() => {
    let items = [...issues]

    // Role-based visibility check:
    // USER can only see issues they reported or issues assigned to them.
    if (role === 'USER') {
      items = items.filter((i) => {
        const isReporter = i.reporter?.email?.toLowerCase() === user?.email?.toLowerCase()
        const isAssignee = i.assignee?.email?.toLowerCase() === user?.email?.toLowerCase() || i.assignedTo?.toLowerCase() === user?.name?.toLowerCase()
        return isReporter || isAssignee
      })
    }

    // Query filter
    if (query) {
      const q = query.toLowerCase()
      items = items.filter((i) => {
        const idStr = formatIssueId(i.id).toLowerCase()
        const titleStr = (i.title || '').toLowerCase()
        return idStr.includes(q) || titleStr.includes(q)
      })
    }

    // Status filter
    if (statusFilter !== 'ALL') {
      items = items.filter((i) => i.status === statusFilter)
    }

    // Priority filter
    if (priorityFilter !== 'ALL') {
      items = items.filter((i) => i.priority === priorityFilter)
    }

    // Sorting
    items.sort((a, b) => {
      const aDate = a.createdAt ? String(a.createdAt) : ''
      const bDate = b.createdAt ? String(b.createdAt) : ''
      if (sort === 'DATE_ASC') return aDate.localeCompare(bDate)
      if (sort === 'DATE_DESC') return bDate.localeCompare(aDate)
      if (sort === 'PRIORITY') {
        const priorities = { HIGH: 3, MEDIUM: 2, LOW: 1 }
        const aVal = priorities[a.priority] || 0
        const bVal = priorities[b.priority] || 0
        return bVal - aVal
      }
      return 0
    })

    return items
  }, [issues, role, user, query, statusFilter, priorityFilter, sort])

  async function handleDelete(e, id) {
    e.stopPropagation()
    if (!confirm('Are you sure you want to delete this ticket?')) return
    try {
      await issuesApi.remove(id)
      toast.success('Ticket deleted successfully.')
      loadIssues()
    } catch (err) {
      console.error(err)
      toast.error('Failed to delete issue.')
    }
  }

  return (
    <div className="stack">
      <Card>
        <CardHeader className="row-between">
          <div>
            <CardTitle>Issues List Dashboard</CardTitle>
            <div className="muted" style={{ marginTop: '2px' }}>
              Showing {rows.length} tickets matching filters.
            </div>
          </div>
          <Button onClick={() => navigate('/app/issues/new')}>
            <Plus size={16} /> Create Ticket
          </Button>
        </CardHeader>
        <CardBody>
          {loading && <div className="muted" style={{ marginBottom: '14px' }}>Querying tickets…</div>}
          
          <div className="filters">
            <div className="field">
              <Label>Search Query</Label>
              <Input
                value={query}
                onChange={handleQueryChange}
                placeholder="Search by Title or ID"
              />
            </div>
            <div className="field">
              <Label>Status</Label>
              <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="ALL">All Statuses</option>
                <option value="OPEN">OPEN</option>
                <option value="PENDING">PENDING</option>
                <option value="CLOSED">CLOSED</option>
              </Select>
            </div>
            <div className="field">
              <Label>Priority</Label>
              <Select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
                <option value="ALL">All Priorities</option>
                <option value="HIGH">HIGH</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="LOW">LOW</option>
              </Select>
            </div>
            <div className="field">
              <Label>Sort By</Label>
              <Select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="DATE_DESC">Newest First</option>
                <option value="DATE_ASC">Oldest First</option>
                <option value="PRIORITY">Highest Priority</option>
              </Select>
            </div>
          </div>

          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: '100px' }}>ID</th>
                  <th>Title</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Assigned Dev</th>
                  <th>Date Created</th>
                  <th style={{ width: '50px' }}></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item) => {
                  const canDelete = role === 'ADMIN' || String(item.reporter?.id) === String(user?.id)
                  const priorityClass = item.priority === 'HIGH' ? 'priority-border-high' : item.priority === 'MEDIUM' ? 'priority-border-medium' : 'priority-border-low'
                  return (
                    <tr
                      key={item.id}
                      onClick={() => navigate(`/app/issues/${item.id}`)}
                      className="row-click"
                    >
                      <td className={`mono ${priorityClass}`} style={{ fontWeight: 800 }}>{formatIssueId(item.id)}</td>
                      <td style={{ fontWeight: 700 }}>{item.title}</td>
                      <td>
                        <Badge tone={toneForPriority(item.priority)}>{item.priority}</Badge>
                      </td>
                      <td>
                        <Badge tone={toneForStatus(item.status)}>{item.status}</Badge>
                      </td>
                      <td style={{ fontWeight: 600 }}>{assigneeName(item)}</td>
                      <td className="mono" style={{ fontSize: '13px' }}>
                        {item.createdAt ? String(item.createdAt).slice(0, 19).replace('T', ' ') : '-'}
                      </td>
                      <td>
                        {canDelete && (
                          <Button
                            variant="ghost"
                            onClick={(e) => handleDelete(e, item.id)}
                            title="Delete Ticket"
                            style={{ padding: '6px' }}
                          >
                            <Trash2 size={16} style={{ color: '#dc2626' }} />
                          </Button>
                        )}
                      </td>
                    </tr>
                  )
                })}
                {rows.length === 0 && !loading && (
                  <tr>
                    <td colSpan={7} className="muted center" style={{ padding: '30px' }}>
                      No tickets found matching options.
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
