import { CalendlyInline } from "@/components/calendly"
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background"

const visit = [
  "We measure every wall and ceiling in the job.",
  "We check framing for moisture, rot and out-of-plumb studs.",
  "You show us the finish you want, and we show you what each level looks like.",
  "Your written bid arrives by email after the visit.",
] as const

export const Schedule = () => (
  <section id="schedule" className="relative isolate overflow-hidden bg-ink py-20 text-bone sm:py-28">
    <DottedGlowBackground
      className="-z-10 [mask-image:radial-gradient(ellipse_at_60%_50%,#000_35%,transparent_85%)]"
      gap={18}
      radius={1.6}
      color="rgba(240,237,233,0.5)"
      darkColor="rgba(240,237,233,0.5)"
      glowColor="rgba(126,166,242,0.9)"
      darkGlowColor="rgba(126,166,242,0.9)"
      opacity={0.7}
      speedMin={0.15}
      speedMax={0.5}
    />
    <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
      <div>
        <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)]">Pick a time for your free estimate</h2>
        <p className="mt-5 max-w-[46ch] text-lg text-bone/80">
          About 45 minutes at your place. Here is what happens while we're there:
        </p>
        <ul className="mt-6 space-y-3 border-l-2 border-chalk-bright/60 pl-5 text-bone/90">
          {visit.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <CalendlyInline />
    </div>
  </section>
)
