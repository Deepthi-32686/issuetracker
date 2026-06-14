import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar,
} from 'recharts'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'

const resolutionData = [
  { week: 'W1', hours: 18 },
  { week: 'W2', hours: 14 },
  { week: 'W3', hours: 22 },
  { week: 'W4', hours: 11 },
]

const performanceData = [
  { name: 'Aarav', closed: 12 },
  { name: 'Sana', closed: 9 },
  { name: 'Rahul', closed: 15 },
  { name: 'Neha', closed: 7 },
]

export function ReportsPage() {
  return (
    <div className="stack">
      <Card>
        <CardHeader>
          <CardTitle>Reports & Analytics</CardTitle>
          <div className="muted">System statistics: resolution time, closed issues, team performance.</div>
        </CardHeader>
      </Card>

      <div className="grid-2">
        <Card>
          <CardHeader>
            <CardTitle>Resolution Time (hrs)</CardTitle>
          </CardHeader>
          <CardBody style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={resolutionData}>
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="hours" stroke="#6d28d9" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Team Performance (Closed issues)</CardTitle>
          </CardHeader>
          <CardBody style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="closed" fill="#a78bfa" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}

