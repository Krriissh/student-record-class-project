import { ArrowDownUp } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'
import { Button } from '../ui/button'
import { Card } from '../ui/card'

export type Column<T> = {
  key: string
  header: string
  sortable?: boolean
  render: (row: T) => ReactNode
  className?: string
}

export function DataTable<T extends { id: string }>({
  rows,
  columns,
  selected,
  onToggleRow,
  onToggleAll,
  sortKey,
  onSort,
}: {
  rows: T[]
  columns: Column<T>[]
  selected?: string[]
  onToggleRow?: (id: string) => void
  onToggleAll?: () => void
  sortKey?: string
  onSort?: (key: string) => void
}) {
  const allSelected = rows.length > 0 && rows.every((row) => selected?.includes(row.id))

  return (
    <Card className="overflow-hidden">
      <div className="max-h-[620px] overflow-auto">
        <table className="w-full min-w-[850px] border-collapse text-left text-sm">
          <thead className="sticky top-0 z-10 bg-muted text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              {selected ? (
                <th className="w-12 px-4 py-3">
                  <input
                    aria-label="Select all rows"
                    checked={allSelected}
                    onChange={onToggleAll}
                    type="checkbox"
                    className="h-4 w-4 rounded border-border accent-primary"
                  />
                </th>
              ) : null}
              {columns.map((column) => (
                <th key={column.key} className={cn('px-4 py-3 font-bold', column.className)}>
                  {column.sortable ? (
                    <Button
                      aria-label={`Sort by ${column.header}`}
                      className="h-auto min-h-0 px-0 py-0 text-xs uppercase tracking-wide"
                      onClick={() => onSort?.(column.key)}
                      variant="ghost"
                    >
                      {column.header}
                      <ArrowDownUp className={cn('h-3.5 w-3.5', sortKey === column.key && 'text-primary')} />
                    </Button>
                  ) : (
                    column.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr key={row.id} className="bg-card transition hover:bg-muted/50">
                {selected ? (
                  <td className="px-4 py-4">
                    <input
                      aria-label={`Select ${row.id}`}
                      checked={selected.includes(row.id)}
                      onChange={() => onToggleRow?.(row.id)}
                      type="checkbox"
                      className="h-4 w-4 rounded border-border accent-primary"
                    />
                  </td>
                ) : null}
                {columns.map((column) => (
                  <td key={column.key} className={cn('px-4 py-4 align-middle', column.className)}>
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
