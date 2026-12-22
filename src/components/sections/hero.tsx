import { useRef } from "react"
import { ArrowDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { gsap, motion, SplitText, useGSAP } from "@/lib/gsap"
import { site } from "@/content/site"

/** Resting opacity of headline letters before the scroll lights them. */
const DIM = 0.15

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

        // Highlight flicker: each word is lit while it sits in the middle of the screen
        // and flickers out as it scrolls towards the top (and back on when scrolling up).
        // A small random offset per word staggers them, so a line never fades as one block.
        split.words.forEach((word) => {
          const offset = gsap.utils.random(-0.06, 0.06)
          gsap
            .timeline({
              scrollTrigger: { trigger: word, start: "top bottom", end: "bottom top", scrub: 0.3 },
              defaults: { easeEach: "steps(1)", ease: "none" },
            })
            .set(word, { opacity: DIM }, 0)
            .to(word, { keyframes: { opacity: [DIM, 0.7, 0.3, 1] }, duration: 0.12 }, 0.1 + offset)
            .to(word, { keyframes: { opacity: [1, 0.4, 0.85, DIM] }, duration: 0.12 }, 0.8 + offset)
            .set({}, {}, 1) // pin the timeline length to 1 so positions read as scroll progress
        })

        return () => split.revert()
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="top" className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-6 py-24">

      <h1 data-hero-title className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tighter text-balance sm:text-7xl md:text-8xl">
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
    </section>
  )
}
