import { AnimatePresence, motion } from 'framer-motion'
import {
  BarChart3,
  Bell,
  BookOpenCheck,
  CalendarCheck,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  UsersRound,
} from 'lucide-react'
import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useUiStore } from '../../store/uiStore'
import { Button } from '../ui/button'
import { CommandPalette } from '../shared/CommandPalette'

const navItems = [
  { label: 'Dashboard', to: '/app/dashboard', icon: LayoutDashboard },
  { label: 'Students', to: '/app/students', icon: UsersRound },
  { label: 'Academic Records', to: '/app/academics', icon: BookOpenCheck },
  { label: 'Attendance', to: '/app/attendance', icon: CalendarCheck },
  { label: 'Settings', to: '/app/settings', icon: Settings },
]

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <aside className="flex h-full flex-col border-r border-border bg-card">
      <div className="flex h-16 items-center gap-3 px-5">
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-primary-foreground">
          <GraduationCap className="h-5 w-5" />
        </div>
        <div>
          <p className="font-black tracking-tight">Northbridge SIS</p>
          <p className="text-xs font-semibold text-muted-foreground">Student records</p>
        </div>
      </div>
      <nav className="grid gap-1 px-3 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                isActive ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`
            }
            onClick={onNavigate}
            to={item.to}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto p-4">
        <div className="rounded-xl border border-border bg-muted p-4">
          <BarChart3 className="h-5 w-5 text-primary" />
          <p className="mt-3 text-sm font-bold">Term readiness</p>
          <p className="mt-1 text-xs text-muted-foreground">94% of core workflows are on track for review week.</p>
        </div>
      </div>
    </aside>
  )
}

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const toggleTheme = useUiStore((state) => state.toggleTheme)
  const theme = useUiStore((state) => state.theme)
  const setCommandOpen = useUiStore((state) => state.setCommandOpen)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed left-0 top-0 hidden h-screen w-72 lg:block">
        <Sidebar />
      </div>
      {mobileOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            aria-label="Close navigation overlay"
            className="absolute inset-0 bg-slate-950/35"
            onClick={() => setMobileOpen(false)}
            type="button"
          />
          <div className="relative h-full w-72 shadow-soft">
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      ) : null}
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/85 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <Button aria-label="Open navigation" className="lg:hidden" onClick={() => setMobileOpen(true)} size="icon" variant="secondary">
              <Menu className="h-5 w-5" />
            </Button>
            <button
              className="hidden min-h-10 w-80 items-center gap-3 rounded-lg border border-border bg-card px-3 text-left text-sm text-muted-foreground shadow-sm transition hover:bg-muted sm:flex"
              onClick={() => setCommandOpen(true)}
              type="button"
            >
              <Search className="h-4 w-4" />
              Search records, pages, actions
              <kbd className="ml-auto rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-bold">Ctrl K</kbd>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <Button aria-label="Open search" className="sm:hidden" onClick={() => setCommandOpen(true)} size="icon" variant="secondary">
              <Search className="h-5 w-5" />
            </Button>
            <Button aria-label="Toggle theme" onClick={toggleTheme} size="icon" variant="secondary">
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button aria-label="Notifications" size="icon" variant="secondary">
              <Bell className="h-5 w-5" />
            </Button>
            <div className="ml-1 hidden items-center gap-3 rounded-lg border border-border bg-card px-3 py-2 sm:flex">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-sm font-black text-accent-foreground">PK</div>
              <div>
                <p className="text-sm font-bold leading-tight">Priya Kapoor</p>
                <p className="text-xs text-muted-foreground">Registrar</p>
              </div>
            </div>
          </div>
        </header>
        <main className="px-4 py-6 sm:px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              initial={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <CommandPalette />
    </div>
  )
}
