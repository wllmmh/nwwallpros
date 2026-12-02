import { Check } from "lucide-react"

import { trades } from "@/content/site"

export const Trades = () => (
  <section id="services" className="bg-gypsum py-20 sm:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
        <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)] text-ink">Every layer of the wall. Same people.</h2>
        <p className="max-w-[60ch] text-lg">
          Most walls take three subcontractors. The framer leaves, the insulator can't come for a week, and the
          drywaller blames the framer for a crooked corner. We build all three layers, in order, with one crew that
          answers for the finished wall.
        </p>
      </div>

      <ol className="mt-14 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
        {trades.map(({ id, title, photo, summary, points }, index) => (
          <li key={id} className="flex flex-col bg-card">
            <img
              src={photo.srcSm}
              alt={photo.alt}
              width={720}
              height={402}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-sm font-semibold text-fir">Layer {index + 1} of 3</p>
              <h3 className="mt-1 text-3xl text-ink">{title}</h3>
              <p className="mt-3">{summary}</p>
              <ul className="mt-5 space-y-2.5 border-t border-border pt-5 text-[0.95rem]">
                {points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <Check className="mt-1 size-4 shrink-0 text-chalk" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
)
