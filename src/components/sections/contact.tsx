import { useRef } from "react"
import { ArrowUpRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { gsap, motion, useGSAP } from "@/lib/gsap"
import { site } from "@/content/site"

export function Contact() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(motion.ok, () => {
        gsap.from("[data-contact-line]", {
          yPercent: 100,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
        })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="contact" className="scroll-mt-16 border-t bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-28">
        <p className="mb-6 text-sm text-muted-foreground">Have a project in mind?</p>
        <div className="overflow-hidden">
          <a
            data-contact-line
            href={`mailto:${site.email}`}
            className="block text-4xl font-semibold tracking-tighter underline-offset-8 hover:underline sm:text-7xl"
          >
            Let&rsquo;s talk.
          </a>
        </div>
        <p className="mt-6 text-lg text-muted-foreground">{site.email}</p>
        <div className="mt-12 flex flex-wrap gap-2">
          {site.links.map((l) => (
            <Button
              key={l.label}
              size="lg"
              variant="outline"
              render={<a href={l.href} target="_blank" rel="noreferrer" />}
              nativeButton={false}
            >
              {l.label} <ArrowUpRightIcon data-icon="inline-end" />
            </Button>
          ))}
        </div>
      </div>
      <footer className="mx-auto flex max-w-6xl justify-between px-6 py-6 text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Built with shadcn/ui and GSAP</span>
      </footer>
    </section>
  )
}
