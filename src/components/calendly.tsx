import { CalendarDays, Phone } from "lucide-react"
import { useEffect, useRef, useState, type ComponentProps } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { business } from "@/content/site"
import { calendlyUrl, isCalendlyEvent, loadCalendly } from "@/lib/calendly"

type BookButtonProps = Omit<ComponentProps<typeof Button>, "onClick" | "asChild">

/**
 * Opens the Calendly popup when configured. Until then it jumps to the
 * scheduling section, which explains the fallback (call or send a request).
 */
export const BookEstimateButton = ({ children = "Book a free estimate", ...props }: BookButtonProps) => {
  const open = async () => {
    if (!calendlyUrl) {
      document.getElementById("schedule")?.scrollIntoView({ behavior: "smooth" })
      return
    }
    try {
      const calendly = await loadCalendly()
      calendly.initPopupWidget({ url: calendlyUrl })
    } catch {
      toast.error("Online booking did not load. Call us or send a project request instead.")
    }
  }
  return (
    <Button onClick={open} {...props}>
      {children}
    </Button>
  )
}

type InlineState = { status: "idle" } | { status: "ready" } | { status: "failed" } | { status: "booked" }

/** Inline scheduler. Renders a fallback panel until VITE_CALENDLY_URL is set. */
export const CalendlyInline = () => {
  const parentRef = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<InlineState>({ status: "idle" })

  useEffect(() => {
    const parent = parentRef.current
    const url = calendlyUrl
    if (!url || !parent) return
    let cancelled = false
    loadCalendly()
      .then((calendly) => {
        if (cancelled) return
        calendly.initInlineWidget({ url, parentElement: parent })
        setState({ status: "ready" })
      })
      .catch(() => !cancelled && setState({ status: "failed" }))

    const onMessage = (event: MessageEvent<unknown>) => {
      if (isCalendlyEvent(event) && event.data.event === "calendly.event_scheduled") {
        setState({ status: "booked" })
        toast.success("Estimate booked. Check your email for the confirmation.")
      }
    }
    window.addEventListener("message", onMessage)
    return () => {
      cancelled = true
      window.removeEventListener("message", onMessage)
    }
  }, [])

  if (!calendlyUrl || state.status === "failed") return <SchedulerFallback failed={state.status === "failed"} />

  return (
    <div
      ref={parentRef}
      className="h-[680px] w-full overflow-hidden rounded-sm bg-white"
      aria-busy={state.status === "idle"}
      aria-label="Calendly scheduler"
    />
  )
}

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const

/** Shown while Calendly is not connected. Mirrors the booking UI so the layout is final. */
const SchedulerFallback = ({ failed }: { failed: boolean }) => (
  <div className="rounded-sm border border-white/15 bg-white/[0.04] p-6 text-bone backdrop-blur-sm sm:p-8">
    <div className="flex items-center gap-3">
      <CalendarDays className="size-5 text-chalk-bright" aria-hidden />
      <p className="font-semibold">Free on-site estimate, about 45 minutes</p>
    </div>
    <div className="mt-6 grid grid-cols-5 gap-2" aria-hidden>
      {WEEKDAYS.map((day) => (
        <div key={day} className="rounded-sm border border-white/10 py-3 text-center">
          <p className="text-xs text-bone/60">{day}</p>
          <p className="mt-1 text-sm">8 am</p>
          <p className="text-sm">1 pm</p>
        </div>
      ))}
    </div>
    <p className="mt-6 text-bone/80">
      {failed
        ? "The online calendar did not load. Call or send a request and we will set a time with you."
        : "Online booking is coming soon. Until then, call and we will put you on the calendar, or send a request and we will call you back."}
    </p>
    <div className="mt-6 flex flex-wrap gap-3">
      <Button asChild size="lg" className="bg-chalk text-white hover:bg-chalk/90">
        <a href={business.phoneHref}>
          <Phone aria-hidden /> Call {business.phoneDisplay}
        </a>
      </Button>
      <Button asChild size="lg" variant="outline" className="border-white/30 bg-transparent text-bone hover:bg-white/10 hover:text-bone">
        <a href="#contact">Send a project request</a>
      </Button>
    </div>
  </div>
)
