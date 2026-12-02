import { BookEstimateButton } from "@/components/calendly"
import { Logo } from "@/components/logo"
import { business } from "@/content/site"

const year = new Date().getFullYear()

export const SiteFooter = () => (
  <footer className="bg-ink text-bone">
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <div className="flex flex-col gap-10 border-b border-white/15 pb-12 md:flex-row md:items-end md:justify-between">
        <p className="max-w-[16ch] font-heading text-[clamp(2.1rem,4.6vw,3.5rem)] font-bold leading-none tracking-tight">
          Ready when your studs are.
        </p>
        <BookEstimateButton size="lg" className="h-12 w-fit bg-chalk px-6 text-base text-white hover:bg-chalk/90" />
      </div>
      <div className="grid gap-10 pt-12 text-sm text-bone/75 sm:grid-cols-2 lg:grid-cols-4">
        <Logo className="h-24 w-auto text-bone" />
        <div>
          <p className="font-semibold text-bone">Contact</p>
          <p className="mt-2">
            <a href={business.phoneHref} className="hover:text-bone">{business.phoneDisplay}</a>
            <br />
            <a href={`mailto:${business.email}`} className="hover:text-bone">{business.email}</a>
          </p>
        </div>
        <div>
          <p className="font-semibold text-bone">Service area</p>
          <p className="mt-2">{business.serviceArea}</p>
        </div>
        <div>
          <p className="font-semibold text-bone">Licensed, bonded and insured</p>
          <p className="mt-2">WA contractor #{business.license}</p>
        </div>
      </div>
      <p className="mt-12 text-xs text-bone/50">
        © {year} {business.name}. Framing, insulation and drywall in Western Washington.
      </p>
    </div>
  </footer>
)
