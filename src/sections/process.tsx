import { BookEstimateButton } from "@/components/calendly"
import { steps } from "@/content/site"

export const Process = () => (
  <section id="process" className="bg-board py-20 sm:py-28">
    <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)] text-ink">From first call to final walkthrough</h2>
        <p className="mt-5 max-w-[46ch] text-lg">
          You know the price before we start and the date we finish. The bid lists every line, so nothing shows up
          on the invoice you didn't agree to.
        </p>
        <BookEstimateButton size="lg" className="mt-8 h-12 bg-chalk px-6 text-base text-white hover:bg-chalk/90" />
      </div>

      <ol className="relative border-l-2 border-dashed border-chalk/50">
        {steps.map(({ title, body }, index) => (
          <li key={title} className="relative pb-10 pl-10 last:pb-0 sm:pl-14">
            <span
              className="absolute -left-[17px] top-0 flex size-8 items-center justify-center rounded-full bg-ink font-heading text-sm font-bold text-bone"
              aria-hidden
            >
              {index + 1}
            </span>
            <h3 className="text-2xl text-ink sm:text-3xl">
              <span className="sr-only">Step {index + 1}: </span>
              {title}
            </h3>
            <p className="mt-2 max-w-[56ch]">{body}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
)
