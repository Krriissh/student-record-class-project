import type { LucideIcon } from 'lucide-react'
import { Card } from '../ui/card'

export function StatCard({
  label,
  value,
  change,
  icon: Icon,
  tone = 'primary',
}: {
  label: string
  value: string
  change: string
  icon: LucideIcon
  tone?: 'primary' | 'success' | 'warning' | 'danger'
}) {
  const toneClass = {
    primary: 'bg-primary/12 text-primary',
    success: 'bg-success/12 text-success',
    warning: 'bg-warning/12 text-warning',
    danger: 'bg-danger/12 text-danger',
  }[tone]

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight">{value}</p>
        </div>
        <div className={`rounded-lg p-3 ${toneClass}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-4 text-xs font-semibold text-muted-foreground">{change}</p>
    </Card>
  )
}
