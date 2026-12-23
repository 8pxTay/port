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
          .from("[data-hero-fade]", { y: 16, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, "-=0.7")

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

      <div data-hero-fade className="w-full">
        <HeroShader />
      </div>
    </section>
  )
}
