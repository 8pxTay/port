import { useRef } from "react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { gsap, motion, useGSAP } from "@/lib/gsap"
import { experience, skills } from "@/content/site"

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

          <div data-reveal className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <Badge key={s} variant="outline" className="h-7 px-3 text-sm">
                {s}
              </Badge>
            ))}
          </div>

          <div data-reveal>
            <h3 className="mb-4 text-sm font-medium text-muted-foreground">Experience</h3>
            <ul>
              {experience.map((job, i) => (
                <li key={i}>
                  {i > 0 && <Separator />}
                  <div className="grid grid-cols-[7rem_1fr] gap-4 py-4 text-sm sm:grid-cols-[9rem_1fr_auto]">
                    <span className="text-muted-foreground tabular-nums">{job.period}</span>
                    <span className="font-medium">{job.title}</span>
                    <span className="col-start-2 text-muted-foreground sm:col-start-auto">{job.company}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
