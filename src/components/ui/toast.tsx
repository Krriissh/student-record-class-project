import * as ToastPrimitive from '@radix-ui/react-toast'
import { CheckCircle2 } from 'lucide-react'
import { createContext, useContext, useMemo, useState } from 'react'

/* eslint-disable react-refresh/only-export-components */
type ToastMessage = { id: number; title: string; description?: string }
type ToastContextValue = { notify: (toast: Omit<ToastMessage, 'id'>) => void }

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const value = useMemo(
    () => ({
      notify: (toast: Omit<ToastMessage, 'id'>) =>
        setToasts((current) => [...current, { ...toast, id: Date.now() }]),
    }),
    [],
  )

  return (
    <ToastContext.Provider value={value}>
      <ToastPrimitive.Provider swipeDirection="right">
        {children}
        {toasts.map((toast) => (
          <ToastPrimitive.Root
            key={toast.id}
            className="grid w-80 gap-1 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-soft"
            duration={2600}
            onOpenChange={(open) => {
              if (!open) setToasts((current) => current.filter((item) => item.id !== toast.id))
            }}
          >
            <ToastPrimitive.Title className="flex items-center gap-2 text-sm font-bold">
              <CheckCircle2 className="h-4 w-4 text-success" />
              {toast.title}
            </ToastPrimitive.Title>
            {toast.description ? (
              <ToastPrimitive.Description className="text-sm text-muted-foreground">
                {toast.description}
              </ToastPrimitive.Description>
            ) : null}
          </ToastPrimitive.Root>
        ))}
        <ToastPrimitive.Viewport className="fixed bottom-4 right-4 z-[80] grid gap-3" />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within ToastProvider')
  return context
}
