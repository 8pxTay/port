// All site copy lives here. Content comes from tayhjordie.com.
// Anything marked GUESS was not on the old site and needs Tay to confirm.

export const site = {
  name: "Tay Hjørdie",
  role: "Senior product designer",
  headline: "Senior product designer making products people enjoy using.",
  location: "Denmark", // GUESS
  availability: "Senior product designer at Clever",
  intro:
    "15 years of designing apps for iOS, Android, watchOS and CarPlay, plus e-commerce sites, self-service portals and design systems.",
  email: "tay@hjordie.dk",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tay-hj%C3%B8rdie-45552743" },
  ],
}

export type CaseStudy = {
  slug: string
  title: string
  client: string
  /** Leave empty if unknown; it is hidden when empty. */
  year?: string
  role: string
  team: string
  summary: string
  tags: string[]
  /** Tailwind gradient used until real cover images exist. */
  cover: string
  problem: string
  process: string[]
  outcome: { value: string; label: string }[]
  /**
   * Images shown at the bottom of the case study modal, in order.
   * Put files in public/cases/<slug>/ and set src to the file name.
   * Leave src empty to show a placeholder frame. wide: false puts two side by side.
   */
  images: { src?: string; alt: string; caption?: string; wide?: boolean }[]
  placeholder: boolean
}

// PLACEHOLDER frames until real image exports are added.
const placeholderImages = (captions: string[]) =>
  captions.map((caption, i) => ({ alt: caption, caption, wide: i === 0 }))

export const caseStudies: CaseStudy[] = [
  {
    slug: "clever",
    title: "Planning EV charging stops for trips into the unknown",
    client: "Clever",
    role: "Senior product designer",
    team: "UX designer, iOS, Android and backend developers",
    summary: "Route planning, fast-charge filters and a shorter charging flow for Clever's app.",
    tags: ["iOS", "Android", "Accessibility", "Design system"],
    cover: "from-lime-200 via-emerald-200 to-teal-200",
    problem:
      "Drivers struggle to find relevant chargers when travelling somewhere new, and many cars can't plan charging stops on their own.",
    process: [
      "Designed route planning that suggests charging stops along the way.",
      "Added a map quick-filter and a brand mark for fast-charging stations.",
      "Rebuilt the charging flow on iOS and Android with fewer steps, with live activities for active sessions.",
      "Worked towards the European Accessibility Act, including full dynamic type support.",
      "Kept Figma components in step with code components on both platforms.",
    ],
    outcome: [
      { value: "4,500", label: "routes planned every week" },
      { value: "33%", label: "of users have changed their system font size" },
    ],
    images: placeholderImages(["Route planning with suggested charging stops", "Fast-charge quick filter on the map", "Live activity during a charging session"]),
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
