import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery } from '@tanstack/react-query'
import { Archive, Eye, Filter, MoreHorizontal, Plus, Search, UserPlus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { DataTable, type Column } from '../../components/shared/DataTable'
import { EmptyState, ErrorState, SkeletonGrid } from '../../components/shared/LoadingState'
import { Button } from '../../components/ui/button'
import { Card, SectionHeader } from '../../components/ui/card'
import { Dialog, DialogContent, DialogTrigger } from '../../components/ui/dialog'
import { Field, Input, Select, Textarea } from '../../components/ui/input'
import { useToast } from '../../components/ui/toast'
import { classes, sections } from '../../data/mockData'
import { initials } from '../../lib/utils'
import { mockApi } from '../../services/mockApi'
import type { Student } from '../../types/school'

const studentSchema = z.object({
  name: z.string().min(3, 'Student name is required'),
  rollNo: z.string().min(3, 'Roll number is required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(8, 'Phone is required'),
  className: z.string().min(1),
  section: z.string().min(1),
  guardian: z.string().min(3, 'Guardian name is required'),
  address: z.string().min(6, 'Address is required'),
  joinedOn: z.string().min(1, 'Joining date is required'),
})

export function StudentsPage() {
  const { notify } = useToast()
  const { data, isLoading, error } = useQuery({ queryKey: ['students'], queryFn: mockApi.getStudents })
  const [query, setQuery] = useState('')
  const [classFilter, setClassFilter] = useState('all')
  const [sortKey, setSortKey] = useState('name')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<string[]>([])
  const [open, setOpen] = useState(false)
  const pageSize = 5

  const form = useForm<z.infer<typeof studentSchema>>({
    resolver: zodResolver(studentSchema),
    defaultValues: { className: 'Grade 8', section: 'A', joinedOn: '2026-05-06' },
  })

  const filtered = useMemo(() => {
    const rows = (data ?? []).filter((student) => {
      const matchesSearch = `${student.name} ${student.rollNo} ${student.email}`.toLowerCase().includes(query.toLowerCase())
      const matchesClass = classFilter === 'all' || student.className === classFilter
      return matchesSearch && matchesClass
    })
    return rows.sort((a, b) => String(a[sortKey as keyof Student]).localeCompare(String(b[sortKey as keyof Student])))
  }, [classFilter, data, query, sortKey])

  const paged = filtered.slice((page - 1) * pageSize, page * pageSize)
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))

  const columns: Column<Student>[] = [
    {
      key: 'name',
      header: 'Student',
      sortable: true,
      render: (student) => (
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/12 text-sm font-black text-primary">{initials(student.name)}</div>
          <div>
            <Link className="font-bold text-foreground hover:text-primary" to={`/app/students/${student.id}`}>
              {student.name}
            </Link>
            <p className="text-xs text-muted-foreground">{student.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'rollNo', header: 'Roll no', sortable: true, render: (student) => <span className="font-semibold">{student.rollNo}</span> },
    { key: 'className', header: 'Class', sortable: true, render: (student) => `${student.className} ${student.section}` },
    {
      key: 'attendanceRate',
      header: 'Attendance',
      sortable: true,
      render: (student) => <span className={student.attendanceRate < 80 ? 'font-bold text-danger' : 'font-semibold'}>{student.attendanceRate}%</span>,
    },
    { key: 'averageScore', header: 'Average', sortable: true, render: (student) => `${student.averageScore}%` },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (student) => (
        <span className={`rounded-md px-2 py-1 text-xs font-bold ${student.status === 'at-risk' ? 'bg-warning/12 text-warning' : 'bg-success/12 text-success'}`}>
          {student.status}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (student) => (
        <div className="flex items-center gap-1">
          <Button asChild aria-label={`View ${student.name}`} size="icon" variant="ghost">
            <Link to={`/app/students/${student.id}`}>
              <Eye className="h-4 w-4" />
            </Link>
          </Button>
          <Button aria-label={`Archive ${student.name}`} onClick={() => notify({ title: 'Archive queued', description: `${student.name} would be archived after confirmation.` })} size="icon" variant="ghost">
            <Archive className="h-4 w-4" />
          </Button>
          <Button aria-label="More actions" size="icon" variant="ghost">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ]

  if (isLoading) return <SkeletonGrid />
  if (error || !data) return <ErrorState message={(error as Error)?.message ?? 'Student data unavailable'} />

  return (
    <div className="grid gap-6">
      <SectionHeader
        title="Students"
        description="Search, filter, sort, select, and manage realistic student records."
        action={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="h-4 w-4" /> Add student</Button>
            </DialogTrigger>
            <DialogContent title="Add Student" description="Create a frontend-only record with validation.">
              <form
                className="grid gap-4"
                onSubmit={form.handleSubmit((values) => {
                  notify({ title: 'Student added', description: `${values.name} is ready in the UI flow.` })
                  setOpen(false)
                  form.reset()
                })}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field error={form.formState.errors.name?.message} label="Name"><Input {...form.register('name')} /></Field>
                  <Field error={form.formState.errors.rollNo?.message} label="Roll number"><Input {...form.register('rollNo')} /></Field>
                  <Field error={form.formState.errors.email?.message} label="Email"><Input {...form.register('email')} /></Field>
                  <Field error={form.formState.errors.phone?.message} label="Phone"><Input {...form.register('phone')} /></Field>
                  <Field label="Class"><Select {...form.register('className')}>{classes.map((item) => <option key={item}>{item}</option>)}</Select></Field>
                  <Field label="Section"><Select {...form.register('section')}>{sections.map((item) => <option key={item}>{item}</option>)}</Select></Field>
                  <Field error={form.formState.errors.guardian?.message} label="Guardian"><Input {...form.register('guardian')} /></Field>
                  <Field error={form.formState.errors.joinedOn?.message} label="Joined on"><Input type="date" {...form.register('joinedOn')} /></Field>
                </div>
                <Field error={form.formState.errors.address?.message} label="Address"><Textarea {...form.register('address')} /></Field>
                <Button type="submit"><UserPlus className="h-4 w-4" /> Save student</Button>
              </form>
            </DialogContent>
          </Dialog>
        }
      />
      <Card className="p-4">
        <div className="grid gap-3 lg:grid-cols-[1fr_180px_auto]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input aria-label="Search students" className="pl-9" onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, roll number, email..." value={query} />
          </div>
          <Select aria-label="Filter by class" onChange={(event) => setClassFilter(event.target.value)} value={classFilter}>
            <option value="all">All classes</option>
            {classes.map((item) => <option key={item}>{item}</option>)}
          </Select>
          <Button onClick={() => notify({ title: 'Filters applied', description: `${filtered.length} records in view.` })} variant="secondary">
            <Filter className="h-4 w-4" /> Apply
          </Button>
        </div>
        {selected.length ? (
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg bg-primary/10 p-3 text-sm font-semibold text-primary">
            {selected.length} selected
            <Button onClick={() => setSelected([])} size="sm" variant="secondary">Clear</Button>
            <Button onClick={() => notify({ title: 'Bulk archive queued', description: `${selected.length} selected records.` })} size="sm" variant="danger">Archive selected</Button>
          </div>
        ) : null}
      </Card>
      {paged.length ? (
        <>
          <DataTable
            columns={columns}
            onSort={(key) => setSortKey(key)}
            onToggleAll={() => setSelected((current) => (paged.every((row) => current.includes(row.id)) ? [] : paged.map((row) => row.id)))}
            onToggleRow={(id) => setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))}
            rows={paged}
            selected={selected}
            sortKey={sortKey}
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Page {page} of {pageCount}</span>
            <div className="flex gap-2">
              <Button disabled={page === 1} onClick={() => setPage((value) => value - 1)} variant="secondary">Previous</Button>
              <Button disabled={page === pageCount} onClick={() => setPage((value) => value + 1)} variant="secondary">Next</Button>
            </div>
          </div>
        </>
      ) : (
        <EmptyState title="No students found" detail="Try adjusting the search or class filter." />
      )}
    </div>
  )
}
