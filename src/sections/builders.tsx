import { Button } from "@/components/ui/button"
import { photos } from "@/content/site"

const terms = [
  { term: "How we bid", detail: "Per square foot for framing, per sheet for board, from your plans." },
  { term: "Paperwork", detail: "Certificate of insurance and W-9 sent before we start." },
  { term: "Schedule", detail: "We book inspections and show up on the day the schedule says." },
] as const

export const Builders = () => (
  <section aria-labelledby="builders-title" className="bg-ink text-bone">
    <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
      <img
        src={photos.layout.src}
        alt={photos.layout.alt}
        width={1600}
        height={893}
        loading="lazy"
        decoding="async"
        className="h-full min-h-72 w-full object-cover"
      />
      <div className="px-5 py-16 sm:px-12 sm:py-20">
        <h2 id="builders-title" className="text-[clamp(2.1rem,4vw,3.25rem)]">
          Builders: sub us on the next one
        </h2>
        <p className="mt-5 max-w-[52ch] text-bone/80">
          We frame, insulate and board new homes, ADUs and remodels for general contractors around the Sound. Send
          plans and a start date and we'll return a number.
        </p>
        <dl className="mt-8 divide-y divide-white/15 border-y border-white/15">
          {terms.map(({ term, detail }) => (
            <div key={term} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <dt className="font-semibold text-chalk-bright">{term}</dt>
              <dd className="text-bone/85">{detail}</dd>
            </div>
          ))}
        </dl>
        <Button asChild size="lg" variant="outline" className="mt-8 h-12 border-bone/40 bg-transparent px-6 text-base text-bone hover:bg-bone hover:text-ink">
          <a href="#contact">Send plans for a bid</a>
        </Button>
      </div>
    </div>
  </section>
)
