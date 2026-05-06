import * as Tabs from '@radix-ui/react-tabs'
import { useQuery } from '@tanstack/react-query'
import { CalendarCheck, GraduationCap, Mail, MapPin, Phone } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { ErrorState, SkeletonGrid } from '../../components/shared/LoadingState'
import { StatCard } from '../../components/shared/StatCard'
import { Card, SectionHeader } from '../../components/ui/card'
import { initials } from '../../lib/utils'
import { mockApi } from '../../services/mockApi'

export function StudentProfilePage() {
  const { id = '' } = useParams()
  const { data: student, isLoading, error } = useQuery({ queryKey: ['student', id], queryFn: () => mockApi.getStudent(id) })

  if (isLoading) return <SkeletonGrid />
  if (error || !student) return <ErrorState message={(error as Error)?.message ?? 'Student profile unavailable'} />

  return (
    <div className="grid gap-6">
      <SectionHeader title={student.name} description={`${student.rollNo} · ${student.className} ${student.section} · ${student.status}`} />
      <Card className="p-5">
        <div className="flex flex-col gap-5 md:flex-row md:items-center">
          <div className="grid h-24 w-24 place-items-center rounded-xl bg-primary text-3xl font-black text-primary-foreground">{initials(student.name)}</div>
          <div className="grid flex-1 gap-2 text-sm text-muted-foreground sm:grid-cols-2 xl:grid-cols-4">
            <span className="flex items-center gap-2"><Mail className="h-4 w-4" /> {student.email}</span>
            <span className="flex items-center gap-2"><Phone className="h-4 w-4" /> {student.phone}</span>
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {student.address}</span>
            <span className="flex items-center gap-2"><GraduationCap className="h-4 w-4" /> Guardian: {student.guardian}</span>
          </div>
        </div>
      </Card>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={CalendarCheck} label="Attendance" value={`${student.attendanceRate}%`} change="Current term average" />
        <StatCard icon={GraduationCap} label="Academic average" value={`${student.averageScore}%`} change="Across core subjects" />
        <StatCard icon={GraduationCap} label="Pass rate" value={`${student.passRate}%`} change="Assessment completion" />
      </div>
      <Tabs.Root defaultValue="overview">
        <Tabs.List className="mb-4 flex flex-wrap gap-2">
          {['overview', 'academics', 'attendance', 'notes'].map((tab) => (
            <Tabs.Trigger key={tab} className="rounded-lg border border-border px-4 py-2 text-sm font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" value={tab}>
              {tab}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <Tabs.Content value="overview"><Card className="p-5"><h2 className="font-bold">Student overview</h2><p className="mt-2 text-sm text-muted-foreground">Joined on {student.joinedOn}. Tags: {student.tags.join(', ')}.</p></Card></Tabs.Content>
        <Tabs.Content value="academics"><Card className="p-5"><h2 className="font-bold">Academic summary</h2><p className="mt-2 text-sm text-muted-foreground">Strongest recent indicator: {student.averageScore >= 80 ? 'consistent mastery across core subjects.' : 'needs structured remediation in core subjects.'}</p></Card></Tabs.Content>
        <Tabs.Content value="attendance"><Card className="p-5"><h2 className="font-bold">Attendance notes</h2><p className="mt-2 text-sm text-muted-foreground">Current attendance rate is {student.attendanceRate}%. Threshold alerts activate below 80%.</p></Card></Tabs.Content>
        <Tabs.Content value="notes"><Card className="p-5"><h2 className="font-bold">Counselor notes</h2><p className="mt-2 text-sm text-muted-foreground">No private notes stored in this frontend demo. Add-note flow would open a secure modal.</p></Card></Tabs.Content>
      </Tabs.Root>
    </div>
  )
}
