import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { ToastProvider } from './components/ui/toast'
import { AcademicsPage } from './pages/academics/AcademicsPage'
import { AttendancePage } from './pages/attendance/AttendancePage'
import { ForgotPasswordPage, ResetPasswordPage, SignInPage } from './pages/auth/AuthPages'
import { DashboardPage } from './pages/dashboard/DashboardPage'
import { StudentProfilePage } from './pages/students/StudentProfilePage'
import { StudentsPage } from './pages/students/StudentsPage'
import { SettingsPage } from './pages/settings/SettingsPage'
import { useUiStore } from './store/uiStore'

function KeyboardShortcuts() {
  const setCommandOpen = useUiStore((state) => state.setCommandOpen)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [setCommandOpen])

  return null
}

export default function App() {
  return (
    <ToastProvider>
      <KeyboardShortcuts />
      <Routes>
        <Route element={<SignInPage />} path="/" />
        <Route element={<ForgotPasswordPage />} path="/forgot-password" />
        <Route element={<ResetPasswordPage />} path="/reset-password" />
        <Route element={<AppShell />} path="/app">
          <Route element={<Navigate replace to="/app/dashboard" />} index />
          <Route element={<DashboardPage />} path="dashboard" />
          <Route element={<StudentsPage />} path="students" />
          <Route element={<StudentProfilePage />} path="students/:id" />
          <Route element={<AcademicsPage />} path="academics" />
          <Route element={<AttendancePage />} path="attendance" />
          <Route element={<SettingsPage />} path="settings" />
        </Route>
        <Route element={<Navigate replace to="/app/dashboard" />} path="*" />
      </Routes>
    </ToastProvider>
  )
}
