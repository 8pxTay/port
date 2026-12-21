import { useRef } from "react"
import { ArrowUpRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { gsap, motion, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"
import { caseStudies, type CaseStudy } from "@/content/site"

export function Work() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(motion.ok, () => {
        gsap.set("[data-work-card]", { y: 60, autoAlpha: 0 })
        ScrollTrigger.batch("[data-work-card]", {
          start: "top 85%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", stagger: 0.12 }),
        })
        gsap.from("[data-work-heading]", {
          y: 30,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-work-heading]", start: "top 85%" },
        })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="work" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-24">
      <div data-work-heading className="mb-12 flex items-end justify-between gap-6">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Selected work</h2>
        <p className="hidden max-w-xs text-sm text-muted-foreground sm:block">
          A few projects I am proud of. Open one for the short story.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {caseStudies.map((study, i) => (
          <CaseStudyCard key={study.slug} study={study} wide={i === 0 || (i === caseStudies.length - 1 && caseStudies.length % 2 === 0)} />
        ))}
      </div>
    </section>
  )
}

function CaseStudyCard({ study, wide }: { study: CaseStudy; wide?: boolean }) {
  return (
    <Dialog>
      <DialogTrigger
        data-work-card
        className={cn(
          "group/tile flex cursor-pointer flex-col gap-4 rounded-2xl text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          wide && "md:col-span-2",
        )}
      >
        <Cover study={study} className={cn("aspect-[4/3]", wide && "md:aspect-[21/9]")} />
        <div className="flex items-start justify-between gap-4 px-1">
          <div>
            <h3 className="text-lg font-medium leading-snug tracking-tight">{study.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {[study.client, study.year].filter(Boolean).join(" · ")}
            </p>
          </div>
          <ArrowUpRightIcon className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5 group-hover/tile:text-foreground" />
        </div>
      </DialogTrigger>

      <DialogContent className="block max-h-[90svh] overflow-y-auto p-0 sm:max-w-3xl">
        <Cover study={study} className="aspect-[21/9] shrink-0 rounded-none" />
        <div className="grid gap-6 p-6 sm:p-8">
          <DialogHeader>
            <div className="flex flex-wrap gap-1.5">
              {study.tags.map((t) => (
                <Badge key={t} variant="secondary">{t}</Badge>
              ))}
            </div>
            <DialogTitle className="mt-2 text-2xl font-semibold tracking-tight">{study.title}</DialogTitle>
            <DialogDescription>
              {study.role} · {[study.client, study.year].filter(Boolean).join(" · ")}
            </DialogDescription>
          </DialogHeader>

          {study.outcome.length > 0 && (
          <div className="grid grid-cols-2 gap-4">
            {study.outcome.map((o) => (
              <div key={o.label} className="rounded-xl bg-muted p-4">
                <div className="text-3xl font-semibold tracking-tight">{o.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{o.label}</div>
              </div>
            ))}
          </div>
          )}

          <Separator />

          <div className="grid gap-6 text-base sm:grid-cols-[10rem_1fr]">
            <h4 className="text-sm font-medium text-muted-foreground">Team</h4>
            <p className="text-pretty">{study.team}</p>
            <h4 className="text-sm font-medium text-muted-foreground">The problem</h4>
            <p className="text-pretty">{study.problem}</p>
            <h4 className="text-sm font-medium text-muted-foreground">What I did</h4>
            <ol className="grid list-decimal gap-2 pl-5 marker:text-muted-foreground">
              {study.process.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function Cover({ study, className }: { study: CaseStudy; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl bg-muted", className)}>
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br transition-transform duration-700 ease-out group-hover/tile:scale-[1.03]",
          study.cover,
        )}
      />
      <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
        <span className="text-sm font-medium text-black/70">{study.summary}</span>
        {study.placeholder && (
          <Badge variant="outline" className="shrink-0 border-black/20 bg-white/60 text-black/70">
            Placeholder
          </Badge>
        )}
      </div>
    </div>
  )
}
