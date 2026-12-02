// Our own build of the "contact form grid with details" layout:
// details grid on the left, form on a ruled card on the right.
import { Clock, IdCard, Loader2, Mail, MapPin, Phone } from "lucide-react"
import { useState, type FormEvent, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { business, projectTypes, type ProjectType } from "@/content/site"

const details = [
  { icon: Phone, label: "Call or text", value: business.phoneDisplay, href: business.phoneHref },
  { icon: Clock, label: "Office hours", value: business.hours },
  { icon: Mail, label: "Email", value: business.email, href: `mailto:${business.email}`, wide: true },
  { icon: MapPin, label: "Service area", value: business.serviceArea },
  { icon: IdCard, label: "WA contractor #", value: business.license },
] as const

type ProjectRequest = {
  name: string
  email: string
  phone: string
  city: string
  projectType: ProjectType
  message: string
}

type FieldErrors = Partial<Record<keyof ProjectRequest | "contact", string>>

type FormState =
  | { status: "editing"; errors: FieldErrors }
  | { status: "sending" }
  | { status: "sent" }
  | { status: "failed"; reason: string }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const field = (data: FormData, key: string) => {
  const value = data.get(key)
  return typeof value === "string" ? value.trim() : ""
}
const isProjectType = (value: string): value is ProjectType => (projectTypes as readonly string[]).includes(value)

const parseRequest = (data: FormData): { ok: true; value: ProjectRequest } | { ok: false; errors: FieldErrors } => {
  const raw = {
    name: field(data, "name"),
    email: field(data, "email"),
    phone: field(data, "phone"),
    city: field(data, "city"),
    projectType: field(data, "projectType"),
    message: field(data, "message"),
  }
  const errors: FieldErrors = {}
  if (!raw.name) errors.name = "Enter your name."
  if (!raw.email && !raw.phone) errors.contact = "Enter an email or a phone number so we can reply."
  if (raw.email && !EMAIL.test(raw.email)) errors.email = "Check the email address. It needs an @ and a domain."
  if (!isProjectType(raw.projectType)) errors.projectType = "Pick the closest project type."
  if (raw.message.length < 10) errors.message = "Tell us a little about the job, at least a sentence."
  if (raw.message.length > 4000) errors.message = "Keep it under 4,000 characters. Attach plans by email instead."
  if (Object.keys(errors).length > 0 || !isProjectType(raw.projectType)) return { ok: false, errors }
  return { ok: true, value: { ...raw, projectType: raw.projectType } }
}

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || null

const sendRequest = async (request: ProjectRequest) => {
  if (!endpoint) throw new Error("not-configured")
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(request),
  })
  if (!response.ok) throw new Error(`status-${response.status}`)
}

export const Contact = () => {
  const [state, setState] = useState<FormState>({ status: "editing", errors: {} })
  const errors = state.status === "editing" ? state.errors : {}

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const parsed = parseRequest(new FormData(event.currentTarget))
    if (!parsed.ok) {
      setState({ status: "editing", errors: parsed.errors })
      return
    }
    setState({ status: "sending" })
    try {
      await sendRequest(parsed.value)
      setState({ status: "sent" })
    } catch (error) {
      const notConfigured = error instanceof Error && error.message === "not-configured"
      setState({
        status: "failed",
        reason: notConfigured
          ? `Online requests aren't switched on yet. Call ${business.phoneDisplay} or email ${business.email} and we'll reply the same business day.`
          : `Your request didn't send. Check your connection and try again, or call ${business.phoneDisplay}.`,
      })
    }
  }

  return (
    <section id="contact" className="bg-board py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)] text-ink">Tell us about the job</h2>
          <p className="mt-5 max-w-[46ch] text-lg">
            Rather not book a time yet? Send the basics and we'll call you back the same business day. Builders, email
            plans to {business.email}.
          </p>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
            {details.map(({ icon: Icon, label, value, ...rest }) => (
              <div key={label} className={`flex gap-4 bg-gypsum p-5 ${"wide" in rest ? "sm:col-span-2" : ""}`}>
                <Icon className="mt-0.5 size-5 shrink-0 text-chalk" aria-hidden />
                <div className="min-w-0">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 break-words font-semibold text-ink">
                    {"href" in rest ? (
                      <a href={rest.href} className="underline-offset-4 hover:underline">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative rounded-sm border border-border bg-card p-6 shadow-[0_1px_0_#c6ccd0] sm:p-10">
          {state.status === "sent" ? (
            <div role="status" className="py-10">
              <h3 className="text-4xl text-ink">Request sent</h3>
              <p className="mt-3 max-w-[44ch]">
                We'll call or email you by the end of the next business day to set up the estimate.
              </p>
              <Button variant="outline" className="mt-6" onClick={() => setState({ status: "editing", errors: {} })}>
                Send another request
              </Button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Name" error={errors.name} className="sm:col-span-2">
                <Input id="name" name="name" autoComplete="name" required aria-invalid={!!errors.name} />
              </Field>
              <Field id="email" label="Email" error={errors.email ?? errors.contact}>
                <Input id="email" name="email" type="email" autoComplete="email" aria-invalid={!!(errors.email ?? errors.contact)} />
              </Field>
              <Field id="phone" label="Phone" error={errors.contact ? " " : undefined}>
                <Input id="phone" name="phone" type="tel" autoComplete="tel" aria-invalid={!!errors.contact} />
              </Field>
              <Field id="city" label="City" hint="Optional">
                <Input id="city" name="city" autoComplete="address-level2" />
              </Field>
              <Field id="projectType" label="Project type" error={errors.projectType}>
                <Select name="projectType">
                  <SelectTrigger id="projectType" className="w-full" aria-invalid={!!errors.projectType}>
                    <SelectValue placeholder="Choose one" />
                  </SelectTrigger>
                  <SelectContent>
                    {projectTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field id="message" label="What are we building?" error={errors.message} className="sm:col-span-2">
                <Textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Rooms, rough square footage, finish level, when you want to start"
                  aria-invalid={!!errors.message}
                />
              </Field>

              {state.status === "failed" && (
                <p role="alert" className="rounded-sm border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive sm:col-span-2">
                  {state.reason}
                </p>
              )}

              <div className="sm:col-span-2">
                <Button
                  type="submit"
                  size="lg"
                  disabled={state.status === "sending"}
                  className="h-12 w-full bg-chalk px-6 text-base text-white hover:bg-chalk/90 sm:w-auto"
                >
                  {state.status === "sending" && <Loader2 className="animate-spin" aria-hidden />}
                  {state.status === "sending" ? "Sending request" : "Send project request"}
                </Button>
                <p className="mt-3 text-sm text-muted-foreground">We use your details only to reply about this job.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

type FieldProps = {
  id: string
  label: string
  hint?: string
  error?: string
  className?: string
  children: ReactNode
}

const Field = ({ id, label, hint, error, className, children }: FieldProps) => (
  <div className={className}>
    <div className="flex items-baseline justify-between">
      <Label htmlFor={id} className="text-ink">
        {label}
      </Label>
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </div>
    <div className="mt-2">{children}</div>
    {error?.trim() && (
      <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
        {error}
      </p>
    )}
  </div>
)
