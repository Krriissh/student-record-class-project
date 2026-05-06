import { useQuery } from '@tanstack/react-query'
import { Calculator, FileText, Save } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ErrorState, SkeletonGrid } from '../../components/shared/LoadingState'
import { Button } from '../../components/ui/button'
import { Card, SectionHeader } from '../../components/ui/card'
import { Input, Select } from '../../components/ui/input'
import { useToast } from '../../components/ui/toast'
import { subjects } from '../../data/mockData'
import { mockApi } from '../../services/mockApi'

function gradeFor(score: number) {
  if (score >= 90) return 'A+'
  if (score >= 80) return 'A'
  if (score >= 70) return 'B'
  if (score >= 60) return 'C'
  return 'Needs support'
}

export function AcademicsPage() {
  const { notify } = useToast()
  const { data, isLoading, error } = useQuery({ queryKey: ['academics'], queryFn: mockApi.getAcademicRecords })
  const [selectedStudent, setSelectedStudent] = useState('')
  const [scores, setScores] = useState<Record<string, number>>({
    Mathematics: 86,
    Science: 82,
    English: 91,
    'Social Studies': 76,
    'Computer Science': 94,
  })

  const average = useMemo(() => Object.values(scores).reduce((sum, score) => sum + score, 0) / subjects.length, [scores])

  if (isLoading) return <SkeletonGrid />
  if (error || !data) return <ErrorState message={(error as Error)?.message ?? 'Academic data unavailable'} />

  const student = data.students.find((item) => item.id === selectedStudent) ?? data.students[0]

  return (
    <div className="grid gap-6">
      <SectionHeader title="Academic Records" description="Enter marks, preview grades, inspect subject cards, and review a report-card layout." />
      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="p-5">
          <div className="mb-5 flex items-center gap-3">
            <Calculator className="h-5 w-5 text-primary" />
            <h2 className="font-bold">Marks entry</h2>
          </div>
          <div className="grid gap-4">
            <Select value={student.id} onChange={(event) => setSelectedStudent(event.target.value)} aria-label="Select student">
              {data.students.map((item) => <option key={item.id} value={item.id}>{item.name} · {item.className}</option>)}
            </Select>
            {subjects.map((subject) => (
              <label key={subject} className="grid gap-2 text-sm font-semibold">
                {subject}
                <Input
                  max={100}
                  min={0}
                  onChange={(event) => setScores((current) => ({ ...current, [subject]: Number(event.target.value) }))}
                  type="number"
                  value={scores[subject]}
                />
              </label>
            ))}
            <div className="rounded-xl border border-border bg-muted p-4">
              <p className="text-sm font-semibold text-muted-foreground">Grade calculator preview</p>
              <p className="mt-2 text-3xl font-black">{average.toFixed(1)}% · {gradeFor(average)}</p>
            </div>
            <Button onClick={() => notify({ title: 'Marks saved', description: 'Mock academic record updated in the UI.' })}>
              <Save className="h-4 w-4" /> Save marks
            </Button>
          </div>
        </Card>
        <div className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {data.subjectAverages.map((subject) => (
              <Card key={subject.subject} className="p-4">
                <p className="text-sm font-semibold text-muted-foreground">{subject.subject}</p>
                <p className="mt-3 text-3xl font-black">{subject.score}%</p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${subject.score}%` }} />
                </div>
              </Card>
            ))}
          </div>
          <Card className="p-6">
            <div className="mb-5 flex items-center gap-3">
              <FileText className="h-5 w-5 text-primary" />
              <div>
                <h2 className="font-bold">Report card preview</h2>
                <p className="text-sm text-muted-foreground">Frontend-only layout for parent review.</p>
              </div>
            </div>
            <div className="rounded-xl border border-border p-5">
              <div className="flex flex-col gap-2 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xl font-black">{student.name}</p>
                  <p className="text-sm text-muted-foreground">{student.rollNo} · {student.className} {student.section}</p>
                </div>
                <div className="rounded-lg bg-accent px-4 py-2 text-sm font-black text-accent-foreground">Term II</div>
              </div>
              <div className="mt-4 grid gap-2">
                {subjects.map((subject) => (
                  <div key={subject} className="flex items-center justify-between rounded-lg bg-muted px-3 py-2 text-sm">
                    <span className="font-semibold">{subject}</span>
                    <span>{scores[subject]}/100 · {gradeFor(scores[subject])}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 rounded-lg bg-primary/10 p-3 text-sm font-semibold text-primary">Overall: {average.toFixed(1)}% · {gradeFor(average)}</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
