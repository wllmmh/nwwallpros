import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { business, faqs } from "@/content/site"

export const Faq = () => (
  <section id="faq" className="bg-gypsum py-20 sm:py-28">
    <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div>
        <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)] text-ink">Questions we get on every estimate</h2>
        <p className="mt-5 max-w-[44ch]">
          We work in {business.serviceArea}. If you're just outside, call anyway. For the right job we'll drive.
        </p>
      </div>
      <Accordion type="single" collapsible className="border-t border-ink">
        {faqs.map(({ q, a }) => (
          <AccordionItem key={q} value={q} className="border-ink/20">
            <AccordionTrigger className="py-5 text-left font-sans text-lg leading-snug font-semibold text-ink tracking-normal hover:no-underline">
              {q}
            </AccordionTrigger>
            <AccordionContent className="max-w-[62ch] pb-5 text-base text-graphite">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
)
