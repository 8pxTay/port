import { useRef } from "react"
import { ArrowDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FLICKER_DIM, gsap, motion, SplitText, useGSAP } from "@/lib/gsap"
import { site } from "@/content/site"
import { HeroShader } from "@/components/hero-shader"

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(motion.ok, () => {
        const split = SplitText.create("[data-hero-title]", { type: "words", mask: "words" })

        // Intro: words rise into place.
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.06 })
          // Intro text and buttons come in together with the headline.
          .from("[data-hero-fade]", { y: 16, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, 0)
          // The portrait uses the same appear as the case cards: rise 60px and fade in.
          .fromTo(
            "[data-hero-appear]",
            { y: 60, autoAlpha: 0 },
            // clearProps: a leftover transform would trap the portrait under the header while it morphs.
            { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", clearProps: "transform" },
            0.2,
          )

        // Highlight flicker: as soon as scrolling starts, the words flicker out one after
        // another, in reading order, and the last one goes before the headline reaches the
        // header. Scrolling back up flickers them on again in reverse.
        const words = split.words
        const flicker = gsap.timeline({
          scrollTrigger: {
            trigger: "[data-hero-title]",
            start: 0, // begins at the very first scroll
            end: "bottom top+=96", // last word is out before the header's fade zone
            scrub: 0.3,
          },
          defaults: { easeEach: "steps(1)", ease: "none" },
        })
        const step = 1 / words.length
        words.forEach((word, i) => {
          const at = i * step * 0.85 + gsap.utils.random(0, step * 0.3)
          flicker.to(word, { keyframes: { opacity: [1, 0.4, 0.85, 0.3, FLICKER_DIM] }, duration: step * 0.6 }, at)
        })
        flicker.set({}, {}, 1)

        // Portrait morph: as you scroll, the portrait shrinks and travels up into the small
        // black dot next to the name in the header, rounding into a circle, then hands over to it.
        const portrait = document.querySelector<HTMLElement>("[data-hero-portrait]")
        const avatar = document.querySelector<HTMLElement>("[data-header-avatar]")
        if (portrait && avatar) {
          // The avatar keeps its full size (so it's never squeezed or clipped); instead the name
          // starts shifted left over the avatar's slot and only slides into place near the end.
          const AVATAR = avatar.offsetWidth
          const GAP = parseFloat(getComputedStyle(avatar).marginRight)
          const name = document.querySelector<HTMLElement>("[data-header-name]")
          gsap.set(avatar, { autoAlpha: 0 })
          if (name) gsap.set(name, { x: -(AVATAR + GAP) })
          // Scroll distance over which the morph plays: until the portrait's top would reach the top.
          // Measure the untransformed parent, so the numbers don't depend on the morph itself.
          // offsetTop/offsetLeft ignore transforms, so the intro's slide-in doesn't skew this.
          const page = (el: HTMLElement) => {
            let top = 0
            let left = 0
            for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) {
              top += n.offsetTop
              left += n.offsetLeft
            }
            return { top, left }
          }
          const boxTop = () => page(portrait).top
          // The photo first scrolls normally with the page (up to 40% of a screen, but stopping
          // before its top leaves the screen), then morphs over the next half screen.
          // travel() is the scroll position where the morph ends.
          const delay = () => Math.min(window.innerHeight * 0.4, boxTop() * 0.8)
          const travel = () => delay() + window.innerHeight * 0.5
          const morph = gsap.timeline({
            scrollTrigger: { start: () => delay(), end: () => travel(), scrub: 0.4, invalidateOnRefresh: true },
            defaults: { ease: "none" },
          })
          morph
            .fromTo(
              portrait,
              { x: 0, y: 0, scale: 1, clipPath: () => "inset(0px round 16px)" },
              {
                // Land the portrait's top-left on the avatar, sized to it. At the end of the morph
                // the page has scrolled by travel(), so the portrait's own top is at boxTop() - travel().
                x: () => avatar.getBoundingClientRect().left - page(portrait).left,
                y: () => avatar.getBoundingClientRect().top - (boxTop() - travel()),
                scale: () => AVATAR / portrait.offsetWidth,
                clipPath: () => `inset(0px round ${portrait.offsetWidth / 2}px)`,
                duration: 1,
              },
              0,
            )
            // From about a third in, the photo darkens into the solid black of the dot.
            .to(portrait.querySelector("[data-portrait-ink]"), { opacity: 1, duration: 0.55, ease: "none" }, 0.35)
            // Near the end, the name slides right to make room for the avatar.
            .to(name, { x: 0, duration: 0.2, ease: "power2.out" }, 0.76)
            .to(portrait, { autoAlpha: 0, duration: 0.04 }, 0.96)
            .to(avatar, { autoAlpha: 1, duration: 0.04 }, 0.96)
        }

        return () => split.revert()
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="top" className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:gap-12">
      <div>
        <h1 data-hero-title className="max-w-xl text-5xl font-semibold leading-[1.05] tracking-tighter text-balance">
          {site.headline}
        </h1>

        <p data-hero-fade className="mt-8 max-w-xl text-lg text-muted-foreground text-pretty">
          {site.intro}
        </p>

        <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-3">
          <Button size="lg" render={<a href="#work" />} nativeButton={false}>
            See selected work <ArrowDownIcon data-icon="inline-end" />
          </Button>
          <Button size="lg" variant="outline" render={<a href="#contact" />} nativeButton={false}>
            Get in touch
          </Button>
        </div>
      </div>

      <div data-hero-appear className="w-full">
        <div data-hero-portrait className="relative z-50 origin-top-left will-change-transform">
          <HeroShader />
          {/* Fades in during the scroll morph, so the photo turns into the header's black dot. */}
          <div data-portrait-ink className="pointer-events-none absolute inset-0 rounded-2xl bg-foreground opacity-0" />
        </div>
      </div>
    </section>
  )
}
