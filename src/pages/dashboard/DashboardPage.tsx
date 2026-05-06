import { useQuery } from '@tanstack/react-query'
import { AlertTriangle, CheckCircle2, TrendingUp, UsersRound } from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartCard } from '../../components/shared/ChartCard'
import { ErrorState, SkeletonGrid } from '../../components/shared/LoadingState'
import { StatCard } from '../../components/shared/StatCard'
import { Card, SectionHeader } from '../../components/ui/card'
import { formatPercent } from '../../lib/utils'
import { mockApi } from '../../services/mockApi'

export function DashboardPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ['dashboard'], queryFn: mockApi.getDashboard })

  if (isLoading) return <SkeletonGrid />
  if (error || !data) return <ErrorState message={(error as Error)?.message ?? 'Dashboard data unavailable'} />

  return (
    <div className="grid gap-6">
      <SectionHeader
        title="Dashboard"
        description="Live-feeling overview of student records, academic performance, attendance, and intervention signals."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={UsersRound} label="Total students" value={String(data.metrics.totalStudents)} change="+3 new admissions this week" />
        <StatCard icon={CheckCircle2} label="Attendance" value={formatPercent(data.metrics.attendancePercent)} change="2.1% above last month" tone="success" />
        <StatCard icon={TrendingUp} label="Pass rate" value={formatPercent(data.metrics.passRate)} change="Midterm cohort average" />
        <StatCard icon={AlertTriangle} label="At-risk students" value={String(data.metrics.atRiskStudents)} change="Needs counselor review" tone="warning" />
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartCard title="Attendance Trend" description="Monthly attendance percentage across active classes.">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.attendanceTrend}>
              <defs>
                <linearGradient id="attendanceGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="month" stroke="var(--muted-foreground)" />
              <YAxis domain={[80, 100]} stroke="var(--muted-foreground)" />
              <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12 }} />
              <Area dataKey="attendance" fill="url(#attendanceGradient)" stroke="var(--primary)" strokeWidth={3} type="monotone" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Class Performance" description="Average midterm score by grade.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.performanceByClass}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="className" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12 }} />
              <Bar dataKey="average" fill="var(--primary)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
      <div className="grid gap-4 xl:grid-cols-[0.85fr_1.15fr]">
        <ChartCard title="Subject Averages" description="Score distribution across core subjects.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.subjectAverages} layout="vertical" margin={{ left: 24 }}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis type="number" stroke="var(--muted-foreground)" />
              <YAxis dataKey="subject" type="category" width={112} stroke="var(--muted-foreground)" />
              <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12 }} />
              <Bar dataKey="score" fill="var(--accent)" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="p-5">
            <h2 className="text-base font-bold">Recent activity</h2>
            <div className="mt-4 grid gap-3">
              {data.activities.map((activity) => (
                <div key={activity.id} className="rounded-lg border border-border bg-muted/45 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold">{activity.title}</p>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{activity.detail}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <h2 className="text-base font-bold">Alerts</h2>
            <div className="mt-4 grid gap-3">
              {data.alerts.map((alert) => (
                <div key={alert.id} className="rounded-lg border border-border p-3">
                  <span className="rounded-md bg-warning/12 px-2 py-1 text-xs font-bold text-warning">{alert.priority}</span>
                  <p className="mt-2 font-semibold">{alert.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{alert.detail}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
