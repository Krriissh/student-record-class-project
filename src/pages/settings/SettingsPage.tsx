import { Bell, Moon, ShieldCheck, UserCog } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { Card, SectionHeader } from '../../components/ui/card'
import { Field, Input, Select } from '../../components/ui/input'
import { useToast } from '../../components/ui/toast'
import { useUiStore } from '../../store/uiStore'

export function SettingsPage() {
  const theme = useUiStore((state) => state.theme)
  const setTheme = useUiStore((state) => state.setTheme)
  const { notify } = useToast()

  return (
    <div className="grid gap-6">
      <SectionHeader title="Settings" description="Profile preferences, theme, and notification controls for the registrar workspace." />
      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <div className="mb-5 flex items-center gap-3">
            <UserCog className="h-5 w-5 text-primary" />
            <h2 className="font-bold">Profile settings</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name"><Input defaultValue="Priya Kapoor" /></Field>
            <Field label="Role"><Input defaultValue="Registrar" /></Field>
            <Field label="Email"><Input defaultValue="registrar@northbridge.edu" /></Field>
            <Field label="Campus"><Select defaultValue="North Campus"><option>North Campus</option><option>East Campus</option></Select></Field>
          </div>
          <Button className="mt-5" onClick={() => notify({ title: 'Profile saved', description: 'Settings are persisted in the UI demo.' })}>Save profile</Button>
        </Card>
        <div className="grid gap-4">
          <Card className="p-5">
            <div className="mb-4 flex items-center gap-3">
              <Moon className="h-5 w-5 text-primary" />
              <h2 className="font-bold">Theme preferences</h2>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(['light', 'dark'] as const).map((item) => (
                <Button key={item} onClick={() => setTheme(item)} variant={theme === item ? 'primary' : 'secondary'}>{item}</Button>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <div className="mb-4 flex items-center gap-3">
              <Bell className="h-5 w-5 text-primary" />
              <h2 className="font-bold">Notifications</h2>
            </div>
            {['Attendance threshold alerts', 'Report card approvals', 'New admission digest'].map((item) => (
              <label key={item} className="flex items-center justify-between gap-4 border-b border-border py-3 text-sm font-semibold last:border-0">
                {item}
                <input className="h-5 w-5 accent-primary" defaultChecked type="checkbox" />
              </label>
            ))}
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-success" />
              <div>
                <h2 className="font-bold">Accessibility</h2>
                <p className="text-sm text-muted-foreground">Visible focus states, semantic labels, and contrast-aware tokens are enabled.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
