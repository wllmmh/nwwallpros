import crewLayout from "@/assets/images/crew-layout-slab.webp"
import crewLayoutSm from "@/assets/images/crew-layout-slab-sm.webp"
import cuttingStuds from "@/assets/images/cutting-studs.webp"
import cuttingStudsSm from "@/assets/images/cutting-studs-sm.webp"
import drywall from "@/assets/images/drywall-hang-and-tape.webp"
import drywallSm from "@/assets/images/drywall-hang-and-tape-sm.webp"
import insulation from "@/assets/images/insulation-and-wiring.webp"
import insulationSm from "@/assets/images/insulation-and-wiring-sm.webp"
import miterSaw from "@/assets/images/miter-saw-framing.webp"
import miterSawSm from "@/assets/images/miter-saw-framing-sm.webp"
import wallPanel from "@/assets/images/wall-panel-nailing.webp"
import wallPanelSm from "@/assets/images/wall-panel-nailing-sm.webp"

/**
 * Every value marked TODO is a placeholder. Replace it with the real
 * business detail before launch. Nothing here is a verified claim.
 */
export const business = {
  name: "NW Wall Pros",
  phoneDisplay: "(253) 555-0142", // TODO: real number (555-01xx is a reserved fictional range)
  phoneHref: "tel:+12535550142", // TODO
  email: "estimates@nwwallpros.com", // TODO: confirm mailbox exists
  license: "NWWALLP000XX", // TODO: WA L&I contractor registration number
  serviceArea: "King, Pierce, Snohomish and Thurston counties", // TODO: confirm
  hours: "Mon to Fri, 7 am to 5 pm",
  instagram: "https://www.instagram.com/", // TODO: account URL
} as const

export type Photo = { src: string; srcSm: string; alt: string }

export const photos = {
  layout: {
    src: crewLayout,
    srcSm: crewLayoutSm,
    alt: "Three crew members measuring a chalk layout on a concrete slab beside a framed two-story house",
  },
  cutting: {
    src: cuttingStuds,
    srcSm: cuttingStudsSm,
    alt: "Carpenter in a hard hat cutting a stud with a circular saw on sawhorses",
  },
  drywall: {
    src: drywall,
    srcSm: drywallSm,
    alt: "Two finishers hanging a drywall sheet and taping seams in a bedroom",
  },
  insulation: {
    src: insulation,
    srcSm: insulationSm,
    alt: "Installer fitting insulation batts between studs while an electrician runs wire",
  },
  miter: {
    src: miterSaw,
    srcSm: miterSawSm,
    alt: "Framer cutting blocking on a miter saw inside a framed room",
  },
  panel: {
    src: wallPanel,
    srcSm: wallPanelSm,
    alt: "Two framers nailing together a wall panel on the subfloor",
  },
} satisfies Record<string, Photo>

export const trades = [
  {
    id: "framing",
    title: "Framing",
    photo: photos.panel,
    summary:
      "Walls laid out from your plans, plumb and square, so cabinets hang straight and doors close without shims.",
    points: [
      "New walls, additions and basement finishes",
      "Load-bearing wall removal with engineered headers",
      "Blocking for TVs, grab bars and cabinets, marked before it gets covered",
    ],
  },
  {
    id: "insulation",
    title: "Insulation",
    photo: photos.insulation,
    summary:
      "Cavities filled tight to the studs, wires and boxes, to the R-value your permit calls for.",
    points: [
      "Fiberglass and mineral wool batts",
      "Sound batts for bedrooms, offices and shared walls",
      "Ready for your insulation inspection before board goes up",
    ],
  },
  {
    id: "drywall",
    title: "Drywall",
    photo: photos.drywall,
    summary:
      "Hung, taped and finished to the level you pick, then sanded and left ready for primer.",
    points: [
      "Level 3 to Level 5 finishes",
      "Smooth, orange peel and knockdown textures",
      "Patches and repairs that match the wall around them",
    ],
  },
] as const

export const steps = [
  {
    title: "Pick a time",
    body: "Book a visit online or call. Tell us what you are building and send plans if you have them.",
  },
  {
    title: "We walk the job",
    body: "We measure, check for moisture and rot, and ask how you will use the room.",
  },
  {
    title: "You get a written bid",
    body: "Line items for framing, insulation and drywall, with materials, start date and the finish level spelled out.",
  },
  {
    title: "One crew builds it",
    body: "The same crew frames, insulates and finishes. You get one schedule and one phone number.",
  },
  {
    title: "Walkthrough with a light",
    body: "We check every wall with a work light held flat to the surface. Anything that shows gets fixed before we invoice.",
  },
] as const

export type Review = {
  quote: string
  name: string
  context: string
  /** True until a real, permissioned customer review replaces it. */
  placeholder: boolean
}

// TODO: replace with real reviews (with the customer's permission) before launch.
export const reviews: Review[] = [
  {
    quote:
      "Our basement had three contractors bid it. NW Wall Pros was the only one who showed up with a moisture meter. Framing to paint-ready took under three weeks.",
    name: "Sample customer",
    context: "Basement finish, Tacoma",
    placeholder: true,
  },
  {
    quote:
      "We run them on our spec homes because the walls come back flat. Our painters stopped complaining about seams.",
    name: "Sample builder",
    context: "Residential builder, Puyallup",
    placeholder: true,
  },
  {
    quote:
      "They found the old wiring before it got buried and told us, instead of just closing it up.",
    name: "Sample customer",
    context: "Kitchen remodel, Olympia",
    placeholder: true,
  },
]

export const faqs = [
  {
    q: "Is the estimate really free?",
    a: "Yes. We come out, measure and give you a written bid. You owe nothing unless you sign it.",
  },
  {
    q: "Are you licensed, bonded and insured?",
    a: `Yes. Our Washington contractor registration number is ${business.license}. You can look it up on the L&I Verify a Contractor page, and we will send our certificate of insurance on request.`,
  },
  {
    q: "Do you pull permits?",
    a: "For framing and insulation work that needs one, we pull it or work under your general contractor's permit. We schedule the framing and insulation inspections so drywall never waits on them.",
  },
  {
    q: "Do you only do whole projects?",
    a: "No. We take framing-only, insulation-only and drywall-only work too. Running all three with one crew is just where you save the most time.",
  },
  {
    q: "Do you work as a subcontractor for builders?",
    a: "Yes. We sub for general contractors and builders on new homes, ADUs and remodels. Send your plans and schedule and we will bid it per square foot or per sheet.",
  },
  {
    q: "How much dust should I expect?",
    a: "Sanding makes dust. We hang plastic at doorways, cover floors and vents, and run a HEPA vacuum at the end of each day.",
  },
] as const

export const projectTypes = [
  "Basement finish",
  "Addition or ADU",
  "Remodel",
  "New construction (builder / GC)",
  "Drywall repair",
  "Something else",
] as const

export type ProjectType = (typeof projectTypes)[number]
