import { Card } from '../ui/card'

export function SkeletonGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" aria-label="Loading content">
      {Array.from({ length: 4 }).map((_, index) => (
        <Card key={index} className="h-36 animate-pulse bg-muted" />
      ))}
    </div>
  )
}

export function EmptyState({ title, detail }: { title: string; detail: string }) {
  return (
    <Card className="grid min-h-56 place-items-center p-8 text-center">
      <div>
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
      </div>
    </Card>
  )
}

export function ErrorState({ message }: { message: string }) {
  return (
    <Card className="border-danger/40 bg-danger/5 p-5">
      <h2 className="font-bold text-danger">Could not load this view</h2>
      <p className="mt-1 text-sm text-muted-foreground">{message}</p>
    </Card>
  )
}
