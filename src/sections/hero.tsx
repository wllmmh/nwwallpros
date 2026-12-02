import { FileText, ShieldCheck, Users } from "lucide-react"

import { BookEstimateButton } from "@/components/calendly"
import { GridMotion, type GridMotionItem } from "@/components/GridMotion"
import { Button } from "@/components/ui/button"
import { business, photos } from "@/content/site"

// Decorative: GridMotion hides its plane from assistive tech, so alt text lives on the gallery below.
const gridItems: GridMotionItem[] = [
  photos.panel.srcSm,
  photos.drywall.srcSm,
  photos.layout.srcSm,
  photos.insulation.srcSm,
  photos.cutting.srcSm,
  photos.miter.srcSm,
]

const credentials = [
  { icon: ShieldCheck, text: `Licensed, bonded, insured. WA #${business.license}` },
  { icon: FileText, text: "Free written, line-item bids" },
  { icon: Users, text: "Homeowners and builders" },
] as const

export const Hero = () => (
  <section id="top" className="relative isolate overflow-hidden bg-ink text-bone">
    <div className="absolute inset-0 -z-10">
      <GridMotion
        items={gridItems}
        rows={4}
        aspectRatio={1.79}
        gap={10}
        radius={2}
        angle={-8}
        speed={14}
        dim={0.6}
        spotlight={0.5}
        parallax={0.35}
        grayscale
        fade={0.35}
        tileColor="#111"
      />
      {/* Legibility scrim: heavier toward the bottom-left where the headline sits. */}
      <div className="absolute inset-0 bg-[linear-gradient(to_top,#000_8%,rgba(0,0,0,0.55)_55%,rgba(0,0,0,0.25)),linear-gradient(to_right,rgba(0,0,0,0.7),transparent_70%)]" />
    </div>

    <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-end px-5 pb-8 pt-24 sm:px-8 sm:pb-10">
      <h1 className="max-w-[13ch] text-[clamp(2.75rem,7.5vw,6.5rem)] text-bone">
        Studs to paint-ready. One crew.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-bone/85 sm:text-xl">
        We frame, insulate and finish walls across Western Washington. No waiting on the next sub. No arguing over
        whose fault the bad seam is.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        <BookEstimateButton size="lg" className="h-12 bg-chalk px-6 text-base text-white hover:bg-chalk/90" />
        <Button asChild variant="link" className="h-12 px-0 text-base text-bone underline-offset-4">
          <a href={business.phoneHref}>or call {business.phoneDisplay}</a>
        </Button>
      </div>
      <p className="mt-3 text-sm text-bone/60">We come to you. You get a written bid. No charge, no obligation.</p>

      <ul className="mt-10 grid gap-4 border-t border-white/15 pt-6 text-sm text-bone/80 sm:grid-cols-3">
        {credentials.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-3">
            <Icon className="size-5 shrink-0 text-chalk-bright" aria-hidden />
            {text}
          </li>
        ))}
      </ul>
    </div>
  </section>
)
