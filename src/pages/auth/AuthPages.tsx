import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, GraduationCap, LockKeyhole, Mail } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { Button } from '../../components/ui/button'
import { Card } from '../../components/ui/card'
import { Field, Input } from '../../components/ui/input'
import { useToast } from '../../components/ui/toast'

const emailSchema = z.object({ email: z.string().email('Enter a valid school email') })
const signInSchema = emailSchema.extend({ password: z.string().min(6, 'Password must be at least 6 characters') })
const resetSchema = z
  .object({
    password: z.string().min(8, 'Use at least 8 characters'),
    confirm: z.string().min(8, 'Confirm your password'),
  })
  .refine((value) => value.password === value.confirm, { message: 'Passwords must match', path: ['confirm'] })

function AuthFrame({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[1.05fr_0.95fr]">
      <section className="hidden min-h-screen flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-white/15">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <p className="text-lg font-black">Northbridge SIS</p>
            <p className="text-sm text-white/70">Premium student operations</p>
          </div>
        </div>
        <div className="max-w-xl">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-accent">Registrar workspace</p>
          <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight">A calm command center for every student record.</h1>
          <p className="mt-5 text-lg text-white/76">Attendance, academics, alerts, and student context come together in one polished frontend demo.</p>
        </div>
        <div className="grid grid-cols-3 gap-4 text-sm">
          {['96% data completeness', '2.4s average workflow', 'WCAG-conscious UI'].map((item) => (
            <div key={item} className="rounded-xl border border-white/15 bg-white/10 p-4 font-semibold">
              {item}
            </div>
          ))}
        </div>
      </section>
      <section className="grid place-items-center p-4">
        <Card className="w-full max-w-md p-6 sm:p-8">
          <div className="mb-7">
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-lg bg-primary/12 text-primary lg:hidden">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-black tracking-tight">{title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          </div>
          {children}
        </Card>
      </section>
    </main>
  )
}

export function SignInPage() {
  const { notify } = useToast()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof signInSchema>>({ resolver: zodResolver(signInSchema), defaultValues: { email: 'registrar@northbridge.edu' } })

  return (
    <AuthFrame title="Sign in" subtitle="Use the demo credentials or any valid email format.">
      <form
        className="grid gap-4"
        onSubmit={handleSubmit(() => notify({ title: 'Signed in', description: 'UI-only demo session started.' }))}
      >
        <Field error={errors.email?.message} label="Email">
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" {...register('email')} />
          </div>
        </Field>
        <Field error={errors.password?.message} label="Password">
          <div className="relative">
            <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" type="password" {...register('password')} defaultValue="northbridge" />
          </div>
        </Field>
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-muted-foreground">
            <input className="h-4 w-4 accent-primary" type="checkbox" /> Remember me
          </label>
          <Link className="font-bold text-primary" to="/forgot-password">
            Forgot password?
          </Link>
        </div>
        <Button className="mt-2" type="submit">
          Continue <ArrowRight className="h-4 w-4" />
        </Button>
        <Button asChild variant="secondary">
          <Link to="/app/dashboard">Enter dashboard demo</Link>
        </Button>
      </form>
    </AuthFrame>
  )
}

export function ForgotPasswordPage() {
  const { notify } = useToast()
  const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof emailSchema>>({ resolver: zodResolver(emailSchema) })
  return (
    <AuthFrame title="Forgot password" subtitle="We will send a reset link to the registered staff email.">
      <form className="grid gap-4" onSubmit={handleSubmit(() => notify({ title: 'Reset link sent', description: 'Check the mock staff inbox.' }))}>
        <Field error={errors.email?.message} label="Email">
          <Input placeholder="registrar@northbridge.edu" {...register('email')} />
        </Field>
        <Button type="submit">Send reset link</Button>
        <Link className="text-center text-sm font-bold text-primary" to="/">Back to sign in</Link>
      </form>
    </AuthFrame>
  )
}

export function ResetPasswordPage() {
  const { notify } = useToast()
  const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof resetSchema>>({ resolver: zodResolver(resetSchema) })
  return (
    <AuthFrame title="Reset password" subtitle="Choose a strong password for the demo account.">
      <form className="grid gap-4" onSubmit={handleSubmit(() => notify({ title: 'Password updated', description: 'The reset flow is complete.' }))}>
        <Field error={errors.password?.message} label="New password">
          <Input type="password" {...register('password')} />
        </Field>
        <Field error={errors.confirm?.message} label="Confirm password">
          <Input type="password" {...register('confirm')} />
        </Field>
        <Button type="submit">Update password</Button>
        <Link className="text-center text-sm font-bold text-primary" to="/">Back to sign in</Link>
      </form>
    </AuthFrame>
  )
}
