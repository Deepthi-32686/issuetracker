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
import { useAuth } from '../auth/AuthProvider.jsx'

const COLORS = ['#6d28d9', '#a78bfa', '#22c55e', '#f59e0b']

export function DashboardPage() {
  const { user } = useAuth()
  const role = user?.role || 'USER'
  const [issues, setIssues] = useState([])

  // ✅ FETCH REAL DATA FROM FASTAPI
  useEffect(() => {
    async function loadIssues() {
      try {
        const data = await issuesApi.list()
        setIssues(data)
      } catch (err) {
        console.error('Failed to load issues:', err)
        setIssues([])
      }
    }

    loadIssues()
  }, [])

  // ✅ STATS FROM REAL BACKEND DATA
  const stats = useMemo(() => {
    const total = issues.length
    const open = issues.filter((i) => i.status === 'OPEN').length
    const closed = issues.filter((i) => i.status === 'CLOSED').length
    const pending = issues.filter((i) => i.status === 'PENDING').length

    return { total, open, closed, pending }
  }, [issues])

  // ✅ PIE CHART DATA
  const statusData = useMemo(
    () => [
      { name: 'Open', value: stats.open },
      { name: 'Pending', value: stats.pending },
      { name: 'Closed', value: stats.closed },
    ],
    [stats]
  )

  // (You can later replace this with real backend analytics API)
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

  return (
    <div className="stack">
      {/* ROLE INFO */}
      <Card>
        <CardHeader>
          <CardTitle>{role === 'ADMIN' ? 'Admin Dashboard' : 'User Dashboard'}</CardTitle>
          <div className="muted">
            Logged in as <strong>{user?.name || 'User'}</strong> ({role})
          </div>
        </CardHeader>
      </Card>

      {/* STATS CARDS */}
      <div className="grid-4">
        <StatCard title="Total Issues" value={stats.total} icon={<Activity size={18} />} />
        <StatCard title="Open Issues" value={stats.open} icon={<AlertTriangle size={18} />} tone="danger" />
        <StatCard title="Pending Issues" value={stats.pending} icon={<Clock size={18} />} tone="warn" />
        <StatCard title="Closed Issues" value={stats.closed} icon={<CheckCircle2 size={18} />} tone="success" />
      </div>

      {/* CHARTS */}
      <div className="grid-2">

        {/* PIE CHART */}
        <Card>
          <CardHeader>
            <CardTitle>Status Distribution</CardTitle>
          </CardHeader>

          <CardBody style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={2}
                >
                  {statusData.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        {/* BAR CHART */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
          </CardHeader>

          <CardBody style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="created" fill="#6d28d9" radius={[8, 8, 0, 0]} />
                <Bar dataKey="closed" fill="#a78bfa" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      {/* RECENT ACTIVITY (still static for now) */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activities</CardTitle>
        </CardHeader>

        <CardBody>
          <div className="activity">

            <div className="activity-item">
              <Badge tone="info">New Comment Added</Badge>
              <div>
                <div className="activity-title">ISS-1001: Login button not responding</div>
                <div className="muted">Meera added a new comment • 09:20</div>
              </div>
            </div>

            <div className="activity-item">
              <Badge tone="success">Ticket Closed</Badge>
              <div>
                <div className="activity-title">ISS-1003: Reports page takes too long</div>
                <div className="muted">Rahul marked it as CLOSED • 14:45</div>
              </div>
            </div>

            <div className="activity-item">
              <Badge tone="warn">Issue Assigned</Badge>
              <div>
                <div className="activity-title">ISS-1004: Attachment upload fails</div>
                <div className="muted">Assigned to Neha • 17:10</div>
              </div>
            </div>

          </div>
        </CardBody>
      </Card>

      {/* Admin-only note (keeps UI minimal but makes dashboards different) */}
      {role === 'ADMIN' ? (
        <Card>
          <CardHeader>
            <CardTitle>Admin Tools</CardTitle>
            <div className="muted">
              As an ADMIN you can access the <strong>Users</strong> page from the sidebar to manage users.
            </div>
          </CardHeader>
        </Card>
      ) : null}

    </div>
  )
}

/* =======================
   STAT CARD COMPONENT
======================= */

function StatCard({ title, value, icon, tone }) {
  return (
    <Card className="stat">
      <CardBody className="stat-body">
        <div className={tone ? `stat-icon ${tone}` : 'stat-icon'}>
          {icon}
        </div>

        <div>
          <div className="stat-value">{value}</div>
          <div className="muted">{title}</div>
        </div>
      </CardBody>
    </Card>
  )
}
