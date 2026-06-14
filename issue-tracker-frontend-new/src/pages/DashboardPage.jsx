import { useEffect, useMemo, useState } from 'react'
import { Activity, AlertTriangle, CheckCircle2, Clock } from 'lucide-react'
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { issuesApi } from '../api/issuesApi.js'
import { issuesDb } from '../data/mockDb.js'
import { useAuth } from '../auth/AuthProvider.jsx'

const CHART_COLORS = ['#6d28d9', '#a78bfa', '#059669', '#d97706']

export function DashboardPage() {
  const { user } = useAuth()
  const role = user?.role || 'USER'
  const [issues, setIssues] = useState([])

  useEffect(() => {
    async function loadIssues() {
      try {
        const data = await issuesApi.list()
        setIssues(Array.isArray(data) ? data : [])
      } catch (err) {
        console.error('Failed to load dashboard issues:', err)
        setIssues([])
      }
    }
    loadIssues()
  }, [])

  // Filter issues based on role for stats and charts accuracy
  const filteredIssues = useMemo(() => {
    if (role === 'USER') {
      return issues.filter((i) => {
        const isReporter = i.reporter?.email?.toLowerCase() === user?.email?.toLowerCase()
        const isAssignee = i.assignee?.email?.toLowerCase() === user?.email?.toLowerCase() || i.assignedTo?.toLowerCase() === user?.name?.toLowerCase()
        return isReporter || isAssignee
      })
    }
    return issues
  }, [issues, role, user])

  // Compute stats
  const stats = useMemo(() => {
    const total = filteredIssues.length
    const open = filteredIssues.filter((i) => i.status === 'OPEN').length
    const closed = filteredIssues.filter((i) => i.status === 'CLOSED').length
    const pending = filteredIssues.filter((i) => i.status === 'PENDING').length
    return { total, open, closed, pending }
  }, [filteredIssues])

  // Pie chart data
  const statusData = useMemo(
    () => [
      { name: 'Open', value: stats.open },
      { name: 'Pending', value: stats.pending },
      { name: 'Closed', value: stats.closed },
    ].filter((x) => x.value > 0),
    [stats]
  )

  // Fallback pie chart data if empty
  const statusChartData = useMemo(() => {
    if (statusData.length === 0) {
      return [{ name: 'No Tickets', value: 1 }]
    }
    return statusData
  }, [statusData])

  // Weekly data (computed or mock fallback)
  const weeklyData = useMemo(
    () => [
      { day: 'Mon', created: 3, closed: 1 },
      { day: 'Tue', created: 2, closed: 2 },
      { day: 'Wed', created: 5, closed: 3 },
      { day: 'Thu', created: 4, closed: 2 },
      { day: 'Fri', created: 6, closed: 5 },
    ],
    []
  )

  // Recent logs
  const recentLogs = useMemo(() => {
    const logs = []
    filteredIssues.slice(0, 3).forEach((item, index) => {
      if (item.status === 'CLOSED') {
        logs.push({
          id: `log-${index}-1`,
          tone: 'success',
          type: 'Ticket Closed',
          title: `ISS-${item.id}: ${item.title}`,
          desc: `Resolved and verified by system member.`,
        })
      } else if (item.assignee) {
        logs.push({
          id: `log-${index}-2`,
          tone: 'warn',
          type: 'Issue Assigned',
          title: `ISS-${item.id}: ${item.title}`,
          desc: `Assigned to developer ${item.assignee.name}.`,
        })
      } else {
        logs.push({
          id: `log-${index}-3`,
          tone: 'info',
          type: 'New Ticket Created',
          title: `ISS-${item.id}: ${item.title}`,
          desc: `Reported by ${item.reporter?.name || 'User'}.`,
        })
      }
    })
    
    // Add default mock logs if issues are few
    if (logs.length === 0) {
      logs.push({
        id: 'default-1',
        tone: 'info',
        type: 'System Init',
        title: 'Workspace Initialized',
        desc: 'New role-based dashboard client compiled successfully.',
      })
    }
    return logs
  }, [issues])

  return (
    <div className="stack">
      {/* Welcome Banner */}
      <Card>
        <CardBody style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 900 }}>
              Welcome Back, {user?.name || 'User'}!
            </h2>
            <div className="muted" style={{ marginTop: '4px' }}>
              Workspace role permissions enabled for: <strong style={{ color: '#7c3aed' }}>{role}</strong>
            </div>
          </div>
          <Badge tone={role === 'ADMIN' ? 'info' : role === 'MANAGER' ? 'warn' : 'neutral'}>
            Role: {role}
          </Badge>
        </CardBody>
      </Card>

      {/* Stats Dashboard cards */}
      <div className="grid-4">
        <StatCard title="Total Tickets" value={stats.total} icon={<Activity size={20} />} />
        <StatCard title="Open Issues" value={stats.open} icon={<AlertTriangle size={20} />} tone="danger" />
        <StatCard title="Pending Review" value={stats.pending} icon={<Clock size={20} />} tone="warn" />
        <StatCard title="Closed / Resolved" value={stats.closed} icon={<CheckCircle2 size={20} />} tone="success" />
      </div>

      {/* Charts section */}
      <div className="grid-2">
        <Card>
          <CardHeader>
            <CardTitle>Ticket Status Distribution</CardTitle>
          </CardHeader>
          <CardBody style={{ height: 260, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {issues.length === 0 ? (
              <div className="muted">No issues found to map distribution.</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusChartData}
                    dataKey="value"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                  >
                    {statusChartData.map((_, idx) => (
                      <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Resolutions Tracker</CardTitle>
          </CardHeader>
          <CardBody style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" stroke="#6b7280" fontSize={11} tickLine={false} />
                <YAxis stroke="#6b7280" fontSize={11} tickLine={false} />
                <Tooltip />
                <Bar dataKey="created" fill="#6d28d9" name="Created" radius={[4, 4, 0, 0]} />
                <Bar dataKey="closed" fill="#c084fc" name="Resolved" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      {/* Activities logs */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity Stream</CardTitle>
        </CardHeader>
        <CardBody>
          <div style={{ display: 'grid', gap: '12px' }}>
            {recentLogs.map((item) => (
              <div key={item.id} style={{
                display: 'flex',
                gap: '14px',
                alignItems: 'flex-start',
                padding: '14px',
                border: '1px solid rgba(109, 40, 217, 0.08)',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.4)'
              }}>
                <Badge tone={item.tone}>{item.type}</Badge>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '14px' }}>{item.title}</div>
                  <div className="muted" style={{ marginTop: '2px', fontSize: '13px' }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Admin/Manager Specific Panels */}
      {role === 'ADMIN' && (
        <Card style={{ borderLeft: '4px solid #3b82f6' }}>
          <CardBody>
            <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 800 }}>Admin Settings Access</h4>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: '13px' }}>
              You are logged in as Administrator. Navigate to the <strong>Users</strong> tab in the sidebar to activate/deactivate accounts or register new members.
            </p>
          </CardBody>
        </Card>
      )}

      {role === 'MANAGER' && (
        <Card style={{ borderLeft: '4px solid #d97706' }}>
          <CardBody>
            <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 800 }}>Manager Core Dashboard</h4>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: '13px' }}>
              You have ticket assignment privileges. Open any issue from the list to assign it to developers, change its status, or leave comments.
            </p>
          </CardBody>
        </Card>
      )}
    </div>
  )
}

function StatCard({ title, value, icon, tone }) {
  return (
    <Card>
      <CardBody className="stat-body">
        <div className={`stat-icon ${tone || ''}`}>{icon}</div>
        <div>
          <div className="stat-value">{value}</div>
          <div className="muted" style={{ marginTop: '2px', fontSize: '13px', fontWeight: 600 }}>{title}</div>
        </div>
      </CardBody>
    </Card>
  )
}
