import * as Dialog from '@radix-ui/react-dialog'
import { Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useUiStore } from '../../store/uiStore'
import { Input } from '../ui/input'

const actions = [
  { label: 'Dashboard', to: '/app/dashboard' },
  { label: 'Students', to: '/app/students' },
  { label: 'Academic Records', to: '/app/academics' },
  { label: 'Attendance', to: '/app/attendance' },
  { label: 'Settings', to: '/app/settings' },
]

export function CommandPalette() {
  const open = useUiStore((state) => state.commandOpen)
  const setOpen = useUiStore((state) => state.setCommandOpen)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-slate-950/35 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-20 z-[60] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded-xl border border-border bg-card p-3 shadow-soft">
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input aria-label="Search commands" className="pl-9" placeholder="Search pages and records..." autoFocus />
          </div>
          <div className="mt-3 grid gap-1">
            {actions.map((action) => (
              <Link
                key={action.to}
                className="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-muted"
                onClick={() => setOpen(false)}
                to={action.to}
              >
                {action.label}
              </Link>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
