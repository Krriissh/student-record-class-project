import { useQuery } from '@tanstack/react-query'
import { CalendarCheck, CheckCircle2, Clock, XCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ErrorState, SkeletonGrid } from '../../components/shared/LoadingState'
import { StatCard } from '../../components/shared/StatCard'
import { Button } from '../../components/ui/button'
import { Card, SectionHeader } from '../../components/ui/card'
import { Select } from '../../components/ui/input'
import { useToast } from '../../components/ui/toast'
import { classes } from '../../data/mockData'
import { mockApi } from '../../services/mockApi'
import type { AttendanceStatus } from '../../types/school'

const statusStyles: Record<AttendanceStatus, string> = {
  present: 'bg-success/14 text-success',
  absent: 'bg-danger/14 text-danger',
  late: 'bg-warning/14 text-warning',
  excused: 'bg-primary/14 text-primary',
}

export function AttendancePage() {
  const { notify } = useToast()
  const { data, isLoading, error } = useQuery({ queryKey: ['attendance'], queryFn: mockApi.getAttendance })
  const [classFilter, setClassFilter] = useState('Grade 10')
  const [statuses, setStatuses] = useState<Record<string, AttendanceStatus>>({})

  const students = useMemo(() => (data?.students ?? []).filter((student) => student.className === classFilter), [classFilter, data])
  const present = students.filter((student) => (statuses[student.id] ?? 'present') === 'present').length

  if (isLoading) return <SkeletonGrid />
  if (error || !data) return <ErrorState message={(error as Error)?.message ?? 'Attendance data unavailable'} />

  return (
    <div className="grid gap-6">
      <SectionHeader title="Attendance" description="Mark daily attendance, filter by class and month, and scan a calendar-style heatmap." />
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={CalendarCheck} label="Class selected" value={classFilter.replace('Grade ', 'G')} change="Current daily register" />
        <StatCard icon={CheckCircle2} label="Present today" value={String(present)} change={`${students.length} students in class`} tone="success" />
        <StatCard icon={Clock} label="Late marks" value={String(Object.values(statuses).filter((item) => item === 'late').length)} change="Marked in this session" tone="warning" />
        <StatCard icon={XCircle} label="Absent marks" value={String(Object.values(statuses).filter((item) => item === 'absent').length)} change="Marked in this session" tone="danger" />
      </div>
      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <Card className="p-5">
          <div className="mb-4 grid gap-3 sm:grid-cols-[180px_180px_auto]">
            <Select aria-label="Class filter" value={classFilter} onChange={(event) => setClassFilter(event.target.value)}>
              {classes.map((item) => <option key={item}>{item}</option>)}
            </Select>
            <Select aria-label="Month filter" defaultValue="April 2026">
              <option>April 2026</option>
              <option>March 2026</option>
              <option>February 2026</option>
            </Select>
            <Button onClick={() => notify({ title: 'Attendance saved', description: `${classFilter} register updated.` })}>Save register</Button>
          </div>
          <div className="grid gap-3">
            {students.map((student) => (
              <div key={student.id} className="grid gap-3 rounded-xl border border-border p-3 sm:grid-cols-[1fr_auto] sm:items-center">
                <div>
                  <p className="font-bold">{student.name}</p>
                  <p className="text-sm text-muted-foreground">{student.rollNo} · Historical attendance {student.attendanceRate}%</p>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {(['present', 'late', 'absent', 'excused'] as AttendanceStatus[]).map((status) => (
                    <button
                      key={status}
                      className={`rounded-lg px-3 py-2 text-xs font-bold capitalize transition ${(statuses[student.id] ?? 'present') === status ? statusStyles[status] : 'bg-muted text-muted-foreground hover:bg-border'}`}
                      onClick={() => setStatuses((current) => ({ ...current, [student.id]: status }))}
                      type="button"
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="font-bold">Attendance heatmap</h2>
          <p className="mt-1 text-sm text-muted-foreground">Calendar-style visualization for April 2026.</p>
          <div className="mt-5 grid grid-cols-7 gap-2">
            {data.attendance.slice(0, 28).map((record, index) => (
              <div
                key={`${record.studentId}-${record.date}-${index}`}
                aria-label={`${record.date} ${record.status}`}
                className={`aspect-square rounded-lg ${statusStyles[record.status]}`}
                title={`${record.date}: ${record.status}`}
              />
            ))}
          </div>
          <div className="mt-5 grid gap-2 text-xs font-semibold text-muted-foreground">
            {Object.keys(statusStyles).map((status) => (
              <div key={status} className="flex items-center gap-2">
                <span className={`h-3 w-3 rounded ${statusStyles[status as AttendanceStatus]}`} />
                {status}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
