import {
  activities,
  alerts,
  attendance,
  attendanceTrend,
  marks,
  performanceByClass,
  students,
  subjectAverages,
} from '../data/mockData'
import type { DashboardMetrics, Student } from '../types/school'

const delay = (ms = 520) => new Promise((resolve) => window.setTimeout(resolve, ms))

async function mock<T>(data: T, failRate = 0.03): Promise<T> {
  await delay(350 + Math.random() * 450)
  if (Math.random() < failRate) throw new Error('Mock network hiccup. Try refreshing this panel.')
  return structuredClone(data)
}

export const mockApi = {
  getDashboard: async () => {
    const active = students.filter((student) => student.status !== 'archived')
    const metrics: DashboardMetrics = {
      totalStudents: active.length,
      attendancePercent: active.reduce((sum, student) => sum + student.attendanceRate, 0) / active.length,
      passRate: active.reduce((sum, student) => sum + student.passRate, 0) / active.length,
      atRiskStudents: active.filter((student) => student.status === 'at-risk').length,
    }
    return mock({ metrics, attendanceTrend, performanceByClass, subjectAverages, activities, alerts })
  },
  getStudents: () => mock(students),
  getStudent: async (id: string) => {
    const student = students.find((item) => item.id === id)
    if (!student) throw new Error('Student not found')
    return mock(student)
  },
  addStudent: async (student: Omit<Student, 'id' | 'status' | 'attendanceRate' | 'passRate' | 'averageScore' | 'tags'>) =>
    mock({
      ...student,
      id: `stu-${Date.now()}`,
      status: 'active',
      attendanceRate: 100,
      passRate: 100,
      averageScore: 0,
      tags: ['New'],
    } satisfies Student, 0),
  getAcademicRecords: () => mock({ students, marks, subjectAverages }),
  getAttendance: () => mock({ students, attendance }),
}
