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
import { caseStudies, type CaseImage, type CaseStudy } from "@/content/site"
import { MODAL_LAYOUT } from "@/content/config"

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

      {MODAL_LAYOUT === "fullscreen" ? <FullscreenModal study={study} /> : <ClassicModal study={study} />}
    </Dialog>
  )
}

/** The original centred modal (max 1106px wide). */
function ClassicModal({ study }: { study: CaseStudy }) {
  return (
        <DialogContent className="flex h-[92svh] flex-col overflow-hidden p-0 sm:h-[90svh] sm:max-w-[1106px]">
          {/* The inner div scrolls, so the close button stays pinned to the top corner. */}
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <Cover study={study} className="aspect-[21/9] shrink-0 rounded-none" />
            <div className="grid gap-8 p-6 sm:p-10">
              <DialogHeader>
                <div className="flex flex-wrap gap-1.5">
                  {study.tags.map((t) => (
                    <Badge key={t} variant="secondary">{t}</Badge>
                  ))}
                </div>
                <DialogTitle className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{study.title}</DialogTitle>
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

              <div className="grid gap-6 text-base sm:grid-cols-[16rem_1fr]">
                <h4 className="text-sm font-medium text-muted-foreground">Team</h4>
                <p className="text-pretty">{study.team}</p>
                <h4 className="text-sm font-medium text-muted-foreground">Context</h4>
                <p className="text-pretty">{study.problem}</p>
                {study.process.length > 0 && (
                  <>
                    <h4 className="text-sm font-medium text-muted-foreground">What I did</h4>
                    <ol className="grid list-decimal gap-2 pl-5 marker:text-muted-foreground">
                      {study.process.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </>
                )}
              </div>

              {study.sections?.map((section) => (
                <section key={section.heading} className="grid gap-6">
                  <Separator />
                  <div className="grid gap-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
                    <h3 className="text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">{section.heading}</h3>
                    <div className="grid gap-3 text-base sm:pt-1.5">
                      {section.body.map((para) => (
                        <p key={para} className="text-pretty">{para}</p>
                      ))}
                    </div>
                  </div>
                  {section.images.length > 0 && <Gallery study={study} images={section.images} />}
                </section>
              ))}

              {study.images.length > 0 && (
                <>
                  <Separator />
                  <Gallery study={study} images={study.images} />
                </>
              )}
            </div>
          </div>
        </DialogContent>
  )
}

/**
 * Experimental near full-screen modal: an editorial layout where each chapter's
 * text sits in a narrow column that stays in view while its images scroll past.
 */
function FullscreenModal({ study }: { study: CaseStudy }) {
  return (
    <DialogContent className="flex h-[calc(100svh-1rem)] w-[calc(100vw-1rem)] max-w-none flex-col overflow-hidden rounded-2xl p-0 sm:h-[calc(100svh-2rem)] sm:w-[calc(100vw-2rem)] sm:max-w-none">
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <Cover study={study} className="h-[45svh] shrink-0 rounded-none sm:h-[70svh]" />

        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 py-12 sm:px-10 sm:py-16 lg:gap-28 lg:px-16 lg:py-24">
          <header className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <DialogTitle className="text-4xl leading-[1.05] font-semibold tracking-tighter text-balance sm:text-5xl lg:text-6xl">
                {study.title}
              </DialogTitle>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {study.tags.map((t) => (
                  <Badge key={t} variant="secondary">{t}</Badge>
                ))}
              </div>
            </div>
            <div className="grid content-start gap-8 lg:col-span-6 lg:col-start-7">
              <DialogDescription className="text-lg leading-relaxed text-pretty text-foreground sm:text-xl">
                {study.problem}
              </DialogDescription>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm sm:grid-cols-3">
                {[
                  ["Role", study.role],
                  ["Client", study.client],
                  ["Team", study.team],
                  ...(study.year ? [["Year", study.year]] : []),
                ].map(([k, v]) => (
                  <div key={k} className={cn(k === "Team" && "col-span-2 sm:col-span-1")}>
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="mt-1 text-pretty">{v}</dd>
                  </div>
                ))}
              </dl>
              {study.outcome.length > 0 && (
                <div className="grid grid-cols-2 gap-4">
                  {study.outcome.map((o) => (
                    <div key={o.label} className="border-t pt-4">
                      <div className="text-4xl font-semibold tracking-tight">{o.value}</div>
                      <div className="mt-1 text-sm text-muted-foreground">{o.label}</div>
                    </div>
                  ))}
                </div>
              )}
              {study.process.length > 0 && (
                <ol className="grid list-decimal gap-2 pl-5 text-base marker:text-muted-foreground">
                  {study.process.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              )}
            </div>
          </header>

          {study.sections?.map((section, i) => (
            <section key={section.heading} className="grid gap-8 border-t pt-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <div className="grid gap-4 lg:sticky lg:top-10">
                  <span className="text-sm text-muted-foreground tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-3xl leading-tight font-semibold tracking-tight text-balance">{section.heading}</h3>
                  {section.body.map((para) => (
                    <p key={para} className="text-base text-pretty text-muted-foreground">{para}</p>
                  ))}
                </div>
              </div>
              {section.images.length > 0 && (
                <div className="lg:col-span-8">
                  <Gallery study={study} images={section.images} />
                </div>
              )}
            </section>
          ))}

          {study.images.length > 0 && (
            <section className="border-t pt-10">
              <Gallery study={study} images={study.images} />
            </section>
          )}
        </div>
      </div>
    </DialogContent>
  )
}

function Cover({ study, className }: { study: CaseStudy; className?: string }) {
  const img = study.coverImage
  return (
    <div
      className={cn("relative overflow-hidden rounded-2xl bg-muted", className)}
      style={img ? { backgroundColor: img.bg } : undefined}
    >
      {img ? (
        <img
          src={asset(study.slug, img.src)}
          alt=""
          className="absolute inset-y-0 right-[8%] h-full w-auto object-contain [mask-image:linear-gradient(to_right,transparent,black_25%,black_94%,transparent)] transition-transform duration-700 ease-out group-hover/tile:scale-[1.03]"
        />
      ) : (
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br transition-transform duration-700 ease-out group-hover/tile:scale-[1.03]",
            study.cover,
          )}
        />
      )}
    </div>
  )
}

const asset = (slug: string, file: string) => `${import.meta.env.BASE_URL}cases/${slug}/${file}`

/** Muted looping clip. Autoplays only when the visitor allows motion; otherwise shows controls. */
function Clip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const reduced = typeof window !== "undefined" && window.matchMedia(motion.reduced).matches
  return (
    <video
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      autoPlay={!reduced}
      controls={reduced}
      preload="metadata"
      className="w-full rounded-xl bg-muted"
    />
  )
}

/** Image files go in public/cases/<slug>/ and are listed in site.ts. */
function Gallery({ study, images }: { study: CaseStudy; images: CaseImage[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {images.map((img, i) => (
        <figure key={i} className={cn("grid gap-2", img.wide !== false && "sm:col-span-2")}>
          {img.src && !img.pending && img.src.endsWith(".mp4") ? (
            <Clip
              src={asset(study.slug, img.src)}
              poster={asset(study.slug, img.src.replace(/\.mp4$/, "-poster.webp"))}
              label={img.alt}
            />
          ) : img.src && !img.pending ? (
            <img
              src={asset(study.slug, img.src)}
              alt={img.alt}
              loading="lazy"
              className="w-full rounded-xl bg-muted"
            />
          ) : (
            <div
              className={cn(
                "flex aspect-[16/10] items-center justify-center rounded-xl bg-gradient-to-br opacity-60",
                study.cover,
              )}
            >
              <span className="rounded-full bg-white/70 px-3 py-1 text-xs text-black/70">
                {img.src ? `Add cases/${study.slug}/${img.src}` : "Image placeholder"}
              </span>
            </div>
          )}
          {img.caption && <figcaption className="text-sm text-muted-foreground">{img.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}
