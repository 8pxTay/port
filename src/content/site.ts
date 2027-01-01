// All site copy lives here. Content comes from tayhjordie.com.
// Anything marked GUESS was not on the old site and needs Tay to confirm.

export const site = {
  name: "Tay Hjørdie",
  role: "Senior product designer",
  headline: "Senior product designer making products people enjoy using.",
  location: "Denmark", // GUESS
  availability: "Senior product designer at Clever",
  intro:
    "15 years of designing apps for iOS, Android, watchOS and CarPlay, plus websites, e-commerce, self-service portals and design systems.",
  email: "tay@hjordie.dk",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tay-hj%C3%B8rdie-45552743" },
  ],
}

export type CaseStudy = {
  slug: string
  title: string
  client: string
  /** Short name for the hover card on the front page; defaults to the first part of client. */
  shortName?: string
  /** Leave empty if unknown; it is hidden when empty. */
  year?: string
  role: string
  team: string
  summary: string
  tags: string[]
  /** Tailwind gradient used until real cover images exist. */
  cover: string
  /** Cover image in public/cases/<slug>/, placed on a background colour that matches its edges. */
  /** Card image. photo: true fills the card edge to edge (object-cover, cropped from position). */
  coverImage?: { src: string; bg: string; photo?: boolean; position?: string }
  /** Optional image for the top of the case view (cases/<slug>/<file>). Falls back to the card cover. */
  headerImage?: string
  problem: string
  process: string[]
  outcome: { value: string; label: string }[]
  /**
   * Images shown at the bottom of the case study modal, in order.
   * Put files in public/cases/<slug>/ and set src to the file name.
   * Leave src empty to show a placeholder frame. wide: false puts two side by side.
   */
  images: CaseImage[]
  /** Optional chapters, each with its own text and images, shown before the gallery. */
  sections?: { heading: string; body: string[]; images: CaseImage[] }[]
  placeholder: boolean
}

export type CaseImage = {
  /** File name inside public/cases/<slug>/. An .mp4 plays as a muted loop, with <name>-poster.webp as its still. */
  src?: string
  alt: string
  caption?: string
  /** false = half width, so two sit side by side. */
  wide?: boolean
  /** true = file not added yet; shows a frame saying which file to add. */
  pending?: boolean
}

// PLACEHOLDER frames until real image exports are added.
const placeholderImages = (captions: string[]) =>
  captions.map((caption, i) => ({ alt: caption, caption, wide: i === 0 }))

export const caseStudies: CaseStudy[] = [
  {
    slug: "clever",
    title: "Making EV charging on the road effortless",
    client: "Clever",
    role: "Senior product designer",
    team: "Product owners, a UX designer, and iOS, Android and backend developers",
    summary:
      "Search, map, filters, route planning, charging and the design system behind Clever's apps.",
    tags: ["iOS", "Android", "CarPlay & Android Auto", "Accessibility", "Design system"],
    cover: "from-lime-200 via-emerald-200 to-teal-200",
    coverImage: { src: "header.webp", bg: "#d5d5d5", photo: true, position: "50% 28%" },
    headerImage: "header.webp",
    problem:
      "Clever wants charging on the road to be as effortless as possible. In a cross-functional team I design the customer-facing interfaces for mobile and in-car use, from search and map, CarPlay and Android Auto to filtering, route planning and quick session starts. I also own and maintain the design system together with the developers.",
    process: [],
    outcome: [
      { value: "4,500", label: "routes planned every week, 2,500 shared to Google or Apple Maps" },
      { value: "33%", label: "of users have changed their system font size" },
    ],
    sections: [
      {
        heading: "Route planning",
        body: [
          "Drivers often struggle to find relevant chargers on a trip, especially somewhere new, and many cars can't plan charging stops on their own.",
          "We built suggested charging stops, which recommends relevant stops along the route. Every week people create 4,500 routes and share 2,500 of them to Google or Apple Maps.",
        ],
        images: [
          { src: "routeplanner.mp4", alt: "Planning a route with suggested charging stops" },
          { src: "route-image.webp", alt: "Suggested charging stops on a route across Denmark", wide: false },
          { src: "route-photo.webp", alt: "A Clever charger by the harbour", wide: false },
        ],
      },
      {
        heading: "Better overview and filtering",
        body: [
          "A quick filter on the map shows only fast-charging points. Fast-charging stations also get a brand mark, so the map signals a higher level of service, such as a Clever Café or restrooms.",
        ],
        images: [
          { src: "quickfilter.mp4", alt: "Turning on the ultra-fast quick filter on the map" },
          { src: "map.webp", alt: "Map, filter settings and station details" },
        ],
      },
      {
        heading: "Accessibility",
        body: [
          "We made sure the app meets the European Accessibility Act, so it can be used regardless of disability, and aimed past compliance to make it better for everyone.",
          "33% of our users have changed their system font size, so supporting text scaling was an obvious choice. The supported features are listed in the App Store.",
        ],
        images: [
          { src: "accessibility.webp", alt: "The App Store listing of Clever's supported accessibility features" },
        ],
      },
      {
        heading: "Improved charging experience",
        body: [
          "The old charging flow dated from when EVs were new and had too many steps. We rebuilt it from scratch on Android and iOS.",
          "Now you pick an outlet and start, or use the camera scanner. Active sessions show as a live activity on both platforms.",
        ],
        images: [
          { src: "swipe-to-start.webp", alt: "Swipe to start charging" },
          { src: "chargeflow.webp", alt: "Choosing an outlet and starting a session" },
          { src: "camerascan.mp4", alt: "Starting a session by scanning the charger with the camera" },
          { src: "car.webp", alt: "Plugging in a Clever charger", wide: false },
          { src: "liveactivity.webp", alt: "Charging status as a live activity on the lock screen", wide: false },
        ],
      },
      {
        heading: "Design system",
        body: [
          "We invest in a shared design system to keep the product consistent and make life easier for users and everyone who contributes.",
          "Every Figma component and token is available in code on Android and iOS. Dynamic type is built in, and components and patterns are split by platform where conventions differ.",
        ],
        images: [
          { src: "darkmode.mp4", alt: "Components switching between light and dark mode in Figma" },
          { src: "buttons.webp", alt: "Button components and states" },
          { src: "lists.webp", alt: "List components" },
        ],
      },
    ],
    images: [],
    placeholder: false,
  },
  {
    slug: "nuuday",
    title: "One music app, two brands, rebuilt from the ground up",
    client: "Nuuday · YouSee & Telmore",
    role: "Senior digital designer",
    team: "UX researcher and frontend developers",
    summary: "New native iOS, Android and Apple Watch apps on a multi-brand design system.",
    tags: ["iOS", "Android", "watchOS", "Multi-brand"],
    cover: "from-violet-200 via-fuchsia-200 to-pink-200",
    problem:
      "The music apps ran on old technology with a dated UI, and every new brand meant more duplicated work.",
    process: [
      "Rebuilt the native apps based on user feedback, testing and insights.",
      "Used native sorting, navigation, context menus and gestures on each platform.",
      "Designed light and dark modes.",
      "Built a Figma system where one switch changes brand, theme and platform.",
      "Added an Apple Watch remote after monthly reviews of customer feedback.",
    ],
    outcome: [
      { value: "450k", label: "active users, Denmark's #2 music app" },
      { value: "3.8 → 4.4", label: "Google Play rating (App Store 3.9 → 4.2)" },
    ],
    images: placeholderImages(["YouSee and Telmore from one design system", "Light and dark mode", "Apple Watch remote"]),
    placeholder: false,
  },
  {
    slug: "pplus",
    title: "A design system for a pension member portal",
    client: "P+ Pension · at NoA Ignite",
    role: "Senior digital designer",
    team: "UX designer and frontend developers",
    summary: "A refreshed site and member portal on a shared Figma and Storybook system.",
    tags: ["Web", "Design system", "Storybook"],
    cover: "from-sky-200 via-blue-200 to-indigo-200",
    problem:
      "A move to a newer version of Umbraco was the chance to refresh the whole interface without starting from scratch.",
    process: [
      "Set up and maintained a design system in Figma and Storybook.",
      "Defined tokens for buttons, icons, type and colour as a single source of truth.",
      "Redesigned existing modules with the client during the migration.",
      "Built a new website on the updated system as a base for future work.",
    ],
    outcome: [],
    images: placeholderImages(["New front page", "Design system in Figma and Storybook", "Redesigned modules"]),
    placeholder: false,
  },
  {
    slug: "telenor",
    title: "Bringing Telenor's new brand to web and apps",
    client: "Telenor Denmark",
    shortName: "Telenor",
    role: "Lead digital designer",
    team: "UX designer, frontend developers and the agency ANTI",
    summary: "Turned a group-wide rebrand into a design system matched to the CMS.",
    tags: ["Web", "Rebrand", "Design system", "E-commerce"],
    cover: "from-cyan-200 via-sky-200 to-blue-300",
    problem:
      "The product overview had to stay simple for customers while leaving room for the discounts and campaigns the business needed.",
    process: [
      "Worked with ANTI to turn the new brand guidelines into web and app design.",
      "Built the guidelines into a design system for every digital touchpoint.",
      "Designed CMS blocks with developers and mirrored them in Figma, so new pages came together fast.",
      "Owned the look and feel of the digital products, helped hire designers and mentored a design student.",
    ],
    outcome: [],
    images: placeholderImages(["Product page", "Navigation on desktop and mobile", "CMS blocks in the Figma design system"]),
    placeholder: false,
  },
]

export const experience = [
  // GUESS: dates and order. Only Clever is confirmed as the current role.
  { period: "Now", company: "Clever", title: "Senior product designer" },
  { period: "—", company: "NoA Ignite", title: "Senior digital designer" },
  { period: "—", company: "Nuuday", title: "Senior digital designer" },
  { period: "—", company: "Telenor Denmark", title: "Lead digital designer" },
]

export const skills = [
  "Product design",
  "iOS & Android",
  "watchOS & CarPlay",
  "Design systems",
  "Accessibility",
  "E-commerce",
  "Self-service",
  "Figma",
  "Storybook",
]
