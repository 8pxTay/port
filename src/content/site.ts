// All site copy lives here. Anything marked PLACEHOLDER is a guess and
// needs Tay's real content before the site goes live.

export const site = {
  name: "Tay", // PLACEHOLDER: full name?
  role: "Product & UI designer",
  location: "Copenhagen, Denmark", // PLACEHOLDER: guess
  availability: "Open to new projects", // PLACEHOLDER
  intro:
    "I design calm, useful interfaces for complex products, from first sketch to shipped component library.", // PLACEHOLDER
  email: "hello@example.com", // PLACEHOLDER: public contact email
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" }, // PLACEHOLDER
    { label: "Dribbble", href: "https://dribbble.com/" }, // PLACEHOLDER
    { label: "Read.cv", href: "https://read.cv/" }, // PLACEHOLDER
  ],
}

export type CaseStudy = {
  slug: string
  title: string
  client: string
  year: string
  role: string
  summary: string
  tags: string[]
  /** Tailwind gradient used until real cover images exist. */
  cover: string
  problem: string
  process: string[]
  outcome: { value: string; label: string }[]
  placeholder: boolean
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "fintech-onboarding",
    title: "Halving drop-off in a banking app's onboarding",
    client: "Fintech client",
    year: "2025",
    role: "Lead product designer",
    summary:
      "Rebuilt a 14-step sign-up into a guided flow with progressive identity checks.",
    tags: ["Mobile", "Research", "Flows"],
    cover: "from-amber-200 via-orange-200 to-rose-200",
    problem:
      "New customers abandoned sign-up at the ID verification step. Support tickets about onboarding were the top category.",
    process: [
      "Ran 8 usability sessions and mapped every point of friction.",
      "Split identity checks so people could explore the app before verifying.",
      "Prototyped three flow variants and tested them with real applicants.",
    ],
    outcome: [
      { value: "−48%", label: "drop-off at verification" },
      { value: "3 min", label: "median time to account" },
    ],
    placeholder: true,
  },
  {
    slug: "design-system",
    title: "A design system three product teams actually use",
    client: "B2B SaaS",
    year: "2024",
    role: "Design systems lead",
    summary:
      "Tokens, components and documentation shared between Figma and React.",
    tags: ["Design system", "Tokens", "Documentation"],
    cover: "from-sky-200 via-indigo-200 to-violet-200",
    problem:
      "Three teams shipped three different button styles, and every new screen started from scratch.",
    process: [
      "Audited 140 screens and grouped every repeated pattern.",
      "Defined a token layer for colour, type, space and motion.",
      "Paired with engineers to ship components with usage docs.",
    ],
    outcome: [
      { value: "60+", label: "components shipped" },
      { value: "2×", label: "faster feature design" },
    ],
    placeholder: true,
  },
  {
    slug: "analytics-dashboard",
    title: "Making an analytics dashboard readable at a glance",
    client: "Data platform",
    year: "2024",
    role: "Product designer",
    summary:
      "Redesigned dense reporting into a dashboard that answers one question per view.",
    tags: ["Web app", "Data viz", "Information design"],
    cover: "from-emerald-200 via-teal-200 to-cyan-200",
    problem:
      "Customers exported data to spreadsheets because the in-app reports were too hard to read.",
    process: [
      "Interviewed 12 customers about the decisions they made with the data.",
      "Restructured reports around those decisions instead of data sources.",
      "Built a chart style guide for consistent, accessible charts.",
    ],
    outcome: [
      { value: "+35%", label: "weekly active users" },
      { value: "−60%", label: "CSV exports" },
    ],
    placeholder: true,
  },
  {
    slug: "side-project",
    title: "A tiny habit tracker, designed and built end to end",
    client: "Side project",
    year: "2023",
    role: "Design & front-end",
    summary: "An experiment in motion design and micro-interactions.",
    tags: ["Motion", "Prototype", "Side project"],
    cover: "from-fuchsia-200 via-pink-200 to-amber-100",
    problem:
      "I wanted to learn how far motion could carry an interface with almost no text.",
    process: [
      "Designed the interaction model in a single afternoon of sketches.",
      "Prototyped the motion in code with GSAP.",
      "Shipped it to a handful of friends and iterated on feedback.",
    ],
    outcome: [
      { value: "1", label: "very happy designer" },
      { value: "∞", label: "streaks kept" },
    ],
    placeholder: true,
  },
]

export const experience = [
  // PLACEHOLDER: all roles are guesses
  { period: "2023 — now", company: "Company name", title: "Senior product designer" },
  { period: "2020 — 2023", company: "Company name", title: "Product designer" },
  { period: "2018 — 2020", company: "Agency name", title: "UI designer" },
]

export const skills = [
  "Product strategy",
  "Interaction design",
  "Design systems",
  "Prototyping",
  "User research",
  "Motion",
  "Figma",
  "Paper",
  "HTML & CSS",
]
