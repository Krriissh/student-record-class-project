import type { Activity, Alert, AttendanceRecord, Mark, Student } from '../types/school'

export const classes = ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12']
export const sections = ['A', 'B', 'C']
export const subjects = ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science']

export const students: Student[] = [
  {
    id: 'stu-1001',
    rollNo: '08A-014',
    name: 'Aarav Mehta',
    email: 'aarav.mehta@northbridge.edu',
    phone: '+91 98765 21014',
    className: 'Grade 8',
    section: 'A',
    guardian: 'Riya Mehta',
    status: 'active',
    attendanceRate: 96.4,
    passRate: 100,
    averageScore: 88,
    address: 'Banjara Hills, Hyderabad',
    joinedOn: '2023-06-12',
    tags: ['Math club', 'Scholarship'],
  },
  {
    id: 'stu-1002',
    rollNo: '09B-028',
    name: 'Diya Sharma',
    email: 'diya.sharma@northbridge.edu',
    phone: '+91 99887 44220',
    className: 'Grade 9',
    section: 'B',
    guardian: 'Neeraj Sharma',
    status: 'active',
    attendanceRate: 91.1,
    passRate: 96,
    averageScore: 82,
    address: 'Indiranagar, Bengaluru',
    joinedOn: '2022-04-03',
    tags: ['Debate', 'House captain'],
  },
  {
    id: 'stu-1003',
    rollNo: '10A-006',
    name: 'Kabir Khan',
    email: 'kabir.khan@northbridge.edu',
    phone: '+91 91234 88776',
    className: 'Grade 10',
    section: 'A',
    guardian: 'Sameera Khan',
    status: 'at-risk',
    attendanceRate: 76.8,
    passRate: 68,
    averageScore: 59,
    address: 'Anna Nagar, Chennai',
    joinedOn: '2021-07-18',
    tags: ['Counselor follow-up'],
  },
  {
    id: 'stu-1004',
    rollNo: '11C-019',
    name: 'Ananya Rao',
    email: 'ananya.rao@northbridge.edu',
    phone: '+91 90000 45612',
    className: 'Grade 11',
    section: 'C',
    guardian: 'Vikram Rao',
    status: 'active',
    attendanceRate: 94.2,
    passRate: 98,
    averageScore: 91,
    address: 'Aundh, Pune',
    joinedOn: '2020-06-20',
    tags: ['Robotics', 'Top performer'],
  },
  {
    id: 'stu-1005',
    rollNo: '12A-011',
    name: 'Ishaan Sen',
    email: 'ishaan.sen@northbridge.edu',
    phone: '+91 98701 77421',
    className: 'Grade 12',
    section: 'A',
    guardian: 'Maya Sen',
    status: 'active',
    attendanceRate: 89.8,
    passRate: 94,
    averageScore: 79,
    address: 'Salt Lake, Kolkata',
    joinedOn: '2019-05-24',
    tags: ['Football', 'STEM'],
  },
  {
    id: 'stu-1006',
    rollNo: '08C-031',
    name: 'Meera Iyer',
    email: 'meera.iyer@northbridge.edu',
    phone: '+91 97654 10988',
    className: 'Grade 8',
    section: 'C',
    guardian: 'Lakshmi Iyer',
    status: 'active',
    attendanceRate: 98.1,
    passRate: 100,
    averageScore: 93,
    address: 'Powai, Mumbai',
    joinedOn: '2023-06-12',
    tags: ['Music', 'Peer mentor'],
  },
  {
    id: 'stu-1007',
    rollNo: '10B-022',
    name: 'Vivaan Patel',
    email: 'vivaan.patel@northbridge.edu',
    phone: '+91 94561 33120',
    className: 'Grade 10',
    section: 'B',
    guardian: 'Harsh Patel',
    status: 'at-risk',
    attendanceRate: 72.4,
    passRate: 61,
    averageScore: 54,
    address: 'Vastrapur, Ahmedabad',
    joinedOn: '2021-07-19',
    tags: ['Attendance watch'],
  },
  {
    id: 'stu-1008',
    rollNo: '11A-004',
    name: 'Sara Thomas',
    email: 'sara.thomas@northbridge.edu',
    phone: '+91 93455 67012',
    className: 'Grade 11',
    section: 'A',
    guardian: 'Jacob Thomas',
    status: 'active',
    attendanceRate: 92.6,
    passRate: 97,
    averageScore: 86,
    address: 'Panampilly Nagar, Kochi',
    joinedOn: '2020-06-20',
    tags: ['Literary society'],
  },
]

export const marks: Mark[] = students.flatMap((student, studentIndex) =>
  subjects.map((subject, subjectIndex) => ({
    studentId: student.id,
    subject,
    exam: 'Midterm',
    score: Math.max(42, Math.min(98, student.averageScore + subjectIndex * 2 - studentIndex)),
    maxScore: 100,
  })),
)

const days = Array.from({ length: 28 }, (_, index) => `2026-04-${String(index + 1).padStart(2, '0')}`)
export const attendance: AttendanceRecord[] = students.flatMap((student, studentIndex) =>
  days.map((date, dayIndex) => {
    const riskFactor = student.status === 'at-risk' ? 4 : 11
    const status = (dayIndex + studentIndex) % riskFactor === 0 ? 'absent' : (dayIndex + studentIndex) % 9 === 0 ? 'late' : 'present'
    return { studentId: student.id, date, status }
  }),
)

export const attendanceTrend = [
  { month: 'Nov', attendance: 91.2 },
  { month: 'Dec', attendance: 89.5 },
  { month: 'Jan', attendance: 93.1 },
  { month: 'Feb', attendance: 92.4 },
  { month: 'Mar', attendance: 94.2 },
  { month: 'Apr', attendance: 91.8 },
]

export const performanceByClass = classes.map((className, index) => ({
  className,
  average: 74 + index * 3 + (index % 2) * 4,
}))

export const subjectAverages = subjects.map((subject, index) => ({
  subject,
  score: 76 + index * 3,
}))

export const activities: Activity[] = [
  { id: 'act-1', title: 'Marks published', detail: 'Grade 10 midterm records updated', time: '12 min ago', tone: 'success' },
  { id: 'act-2', title: 'New admission', detail: 'Meera Iyer added to Grade 8 C', time: '34 min ago', tone: 'info' },
  { id: 'act-3', title: 'Attendance review', detail: '2 students crossed absence threshold', time: '1 hr ago', tone: 'warning' },
  { id: 'act-4', title: 'Profile change', detail: 'Guardian contact verified for Ishaan Sen', time: '2 hr ago', tone: 'info' },
]

export const alerts: Alert[] = [
  { id: 'al-1', title: 'At-risk intervention due', detail: 'Kabir Khan needs counselor note before Friday.', priority: 'high' },
  { id: 'al-2', title: 'Low attendance cluster', detail: 'Grade 10 B attendance fell below 80% this week.', priority: 'medium' },
  { id: 'al-3', title: 'Report cards pending', detail: 'Grade 12 A report previews need final review.', priority: 'low' },
]
