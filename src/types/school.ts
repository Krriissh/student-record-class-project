export type StudentStatus = 'active' | 'at-risk' | 'archived'
export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused'

export type Student = {
  id: string
  rollNo: string
  name: string
  email: string
  phone: string
  className: string
  section: string
  guardian: string
  status: StudentStatus
  attendanceRate: number
  passRate: number
  averageScore: number
  address: string
  joinedOn: string
  tags: string[]
}

export type Mark = {
  studentId: string
  subject: string
  exam: string
  score: number
  maxScore: number
}

export type AttendanceRecord = {
  studentId: string
  date: string
  status: AttendanceStatus
}

export type Activity = {
  id: string
  title: string
  detail: string
  time: string
  tone: 'info' | 'success' | 'warning' | 'danger'
}

export type Alert = {
  id: string
  title: string
  detail: string
  priority: 'low' | 'medium' | 'high'
}

export type DashboardMetrics = {
  totalStudents: number
  attendancePercent: number
  passRate: number
  atRiskStudents: number
}
