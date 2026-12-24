import { useRef } from "react"
import { gsap, motion, useGSAP } from "@/lib/gsap"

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
            I&rsquo;m a Senior Product Designer based in Copenhagen. I strive to design digital
            products that people love and enjoy using. I have more than 15 years of experience,
            ranging from designing apps for Android, iOS, watchOS and CarPlay to e-commerce
            websites, self-service portals and design systems.
          </p>
        </div>
      </div>
    </section>
  )
}
