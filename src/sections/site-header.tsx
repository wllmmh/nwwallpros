import { Menu, Phone, X } from "lucide-react"
import { useState } from "react"

import { BookEstimateButton } from "@/components/calendly"
import { Logo } from "@/components/logo"
import { business } from "@/content/site"

const links = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "How it works" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
] as const

export const SiteHeader = () => {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink text-bone">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label="NW Wall Pros home">
          <Logo variant="mark" className="h-9 w-auto" aria-hidden />
          <span className="font-heading text-lg font-bold tracking-tight">NW Wall Pros</span>
        </a>
        <nav aria-label="Main" className="ml-auto hidden md:block">
          <ul className="flex gap-7 text-sm">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="text-bone/75 transition-colors hover:text-bone">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={business.phoneHref}
          className="ml-auto hidden items-center gap-2 text-sm font-semibold md:ml-0 lg:flex"
        >
          <Phone className="size-4 text-chalk-bright" aria-hidden />
          {business.phoneDisplay}
        </a>
        <BookEstimateButton className="ml-auto hidden bg-chalk text-white hover:bg-chalk/90 sm:inline-flex md:ml-0" />
        <button
          type="button"
          className="ml-auto -mr-2 p-2 sm:ml-0 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/10 px-5 pb-6 md:hidden">
          <ul className="flex flex-col py-2 text-lg">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="block py-3" onClick={() => setOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <a href={business.phoneHref} className="flex items-center gap-2 font-semibold">
              <Phone className="size-4 text-chalk-bright" aria-hidden /> {business.phoneDisplay}
            </a>
            <BookEstimateButton size="lg" className="bg-chalk text-white hover:bg-chalk/90" />
          </div>
        </nav>
      )}
    </header>
  )
}
