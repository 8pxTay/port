import { useRef } from "react"
import { gsap, motion, useGSAP } from "@/lib/gsap"
import { HeroShader } from "@/components/hero-shader"

export function About() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(motion.ok, () => {
        gsap.from("[data-reveal]", {
          y: 40,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
        })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="about" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-24">
      <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
        <h2 data-reveal className="text-3xl font-semibold tracking-tight sm:text-4xl">About</h2>
        <div className="grid gap-10">
          <p data-reveal className="text-xl leading-relaxed text-pretty">
            I&rsquo;m a senior product designer at Clever, the Danish EV charging network. For
            15 years I&rsquo;ve designed apps for iOS, Android, watchOS and CarPlay, e-commerce sites,
            self-service portals and the design systems behind them, always aiming for products
            people enjoy using.
          </p>

          <div data-reveal className="w-full max-w-[602px]">
            <HeroShader />
          </div>
        </div>
      </div>
    </section>
  )
}
