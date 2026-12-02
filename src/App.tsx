import { Toaster } from "@/components/ui/sonner"
import { Builders } from "@/sections/builders"
import { Contact } from "@/sections/contact"
import { Faq } from "@/sections/faq"
import { Hero } from "@/sections/hero"
import { Process } from "@/sections/process"
import { Reviews } from "@/sections/reviews"
import { Schedule } from "@/sections/schedule"
import { SiteFooter } from "@/sections/site-footer"
import { SiteHeader } from "@/sections/site-header"
import { Trades } from "@/sections/trades"

export const App = () => (
  <>
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-bone focus:px-4 focus:py-2 focus:text-ink"
    >
      Skip to content
    </a>
    <SiteHeader />
    <main id="main">
      <Hero />
      <Trades />
      <Process />
      <Builders />
      <Reviews />
      <Schedule />
      <Faq />
      <Contact />
    </main>
    <SiteFooter />
    <Toaster position="bottom-center" />
  </>
)
