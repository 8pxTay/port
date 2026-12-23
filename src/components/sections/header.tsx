import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { gsap, motion, useGSAP } from "@/lib/gsap"
import { site } from "@/content/site"

/** Stacked blur layers: stronger blur covers less height, so the blur eases out downwards. */
const FADE_LAYERS = [
  { blur: 1, to: 100 },
  { blur: 3, to: 80 },
  { blur: 8, to: 60 },
  { blur: 16, to: 40 },
]

const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export function Header() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(motion.ok, () => {
        gsap.from(ref.current, { y: -24, autoAlpha: 0, duration: 0.6, ease: "power2.out", delay: 0.2 })
      })
    },
    { scope: ref },
  )

  return (
    <header
      ref={ref}
      className="sticky top-0 z-40"
    >
      {/* Progressive fade: content scrolling under the nav is washed into the
          background and blurred, both strongest at the top and fading to nothing
          below the nav, so there is no hard edge. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-32">
        {FADE_LAYERS.map(({ blur, to }) => (
          <div
            key={blur}
            className="absolute inset-0"
            style={{
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              maskImage: `linear-gradient(to bottom, black 0%, black ${to * 0.5}%, transparent ${to}%)`,
              WebkitMaskImage: `linear-gradient(to bottom, black 0%, black ${to * 0.5}%, transparent ${to}%)`,
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-transparent" />
      </div>
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center">
          {/* The hero portrait morphs into this avatar on scroll (see hero.tsx). */}
          <a href="#top" aria-label={`${site.name}, back to top`} className="shrink-0 rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
            <img
              data-header-avatar
              src={`${import.meta.env.BASE_URL}hero/portrait.webp`}
              alt=""
              className="mr-2 size-7 shrink-0 rounded-full object-cover grayscale"
            />
          </a>
          <ScrambleName />
        </div>
        <nav className="flex items-center gap-1">
          {nav.map((item) => (
            <Button key={item.href} variant="ghost" size="lg" render={<a href={item.href} />} nativeButton={false}>
              {item.label}
            </Button>
          ))}
        </nav>
      </div>
    </header>
  )
}

/**
 * The name scrambles into place on load and again on hover (GSAP ScrambleText).
 * An invisible copy keeps the link's width fixed, so nothing shifts while letters change.
 */
function ScrambleName() {
  const ref = useRef<HTMLAnchorElement>(null)
  const play = () => {
    const el = ref.current?.querySelector("[data-scramble]")
    if (!el || !window.matchMedia(motion.ok).matches) return
    gsap.to(el, {
      duration: 1,
      ease: "none",
      overwrite: true,
      scrambleText: { text: site.name, chars: "upperAndLowerCase", speed: 0.6, revealDelay: 0.2 },
    })
  }
  useGSAP(() => play(), { scope: ref })
  return (
    <a ref={ref} data-header-name href="#top" onPointerEnter={play} className="relative text-sm font-semibold tracking-tight">
      <span aria-hidden className="invisible">{site.name}</span>
      <span data-scramble aria-hidden className="absolute inset-0 whitespace-nowrap">
        {site.name}
      </span>
      <span className="sr-only">{site.name}</span>
    </a>
  )
}
