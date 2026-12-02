/**
 * Calendly scaffolding. No credentials are required: Calendly's public embed
 * only needs the scheduling page URL. Set VITE_CALENDLY_URL to turn it on.
 * Docs: https://help.calendly.com/hc/en-us/articles/223147027 (embed options)
 */

const WIDGET_JS = "https://assets.calendly.com/assets/external/widget.js"
const WIDGET_CSS = "https://assets.calendly.com/assets/external/widget.css"

export type CalendlyPrefill = {
  name?: string
  email?: string
  customAnswers?: Record<`a${number}`, string>
}

type CalendlyWidget = {
  initInlineWidget: (options: { url: string; parentElement: HTMLElement; prefill?: CalendlyPrefill }) => void
  initPopupWidget: (options: { url: string; prefill?: CalendlyPrefill }) => void
}

declare global {
  interface Window {
    Calendly?: CalendlyWidget
  }
}

const isCalendlyUrl = (value: string) => {
  try {
    const url = new URL(value)
    return url.protocol === "https:" && (url.hostname === "calendly.com" || url.hostname.endsWith(".calendly.com"))
  } catch {
    return false
  }
}

/** The configured scheduling URL, or null when booking is not set up yet. */
export const calendlyUrl: string | null = (() => {
  const raw = import.meta.env.VITE_CALENDLY_URL?.trim()
  return raw && isCalendlyUrl(raw) ? raw : null
})()

let loading: Promise<CalendlyWidget> | null = null

export const loadCalendly = (): Promise<CalendlyWidget> => {
  if (window.Calendly) return Promise.resolve(window.Calendly)
  loading ??= new Promise<CalendlyWidget>((resolve, reject) => {
    const css = document.createElement("link")
    css.rel = "stylesheet"
    css.href = WIDGET_CSS
    document.head.append(css)

    const script = document.createElement("script")
    script.src = WIDGET_JS
    script.async = true
    script.onload = () => (window.Calendly ? resolve(window.Calendly) : reject(new Error("Calendly did not load")))
    script.onerror = () => {
      loading = null
      reject(new Error("Calendly script failed to load"))
    }
    document.body.append(script)
  })
  return loading
}

/** Calendly posts `calendly.*` messages to the parent window. */
export type CalendlyEventName =
  | "calendly.profile_page_viewed"
  | "calendly.event_type_viewed"
  | "calendly.date_and_time_selected"
  | "calendly.event_scheduled"

export const isCalendlyEvent = (event: MessageEvent<unknown>): event is MessageEvent<{ event: CalendlyEventName }> => {
  if (event.origin !== "https://calendly.com") return false
  const { data } = event
  return (
    typeof data === "object" &&
    data !== null &&
    "event" in data &&
    typeof data.event === "string" &&
    data.event.startsWith("calendly.")
  )
}
