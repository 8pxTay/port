import type React from "react"
import { useMemo, useRef, useState } from "react"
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
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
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
      </div>
      {/* Every case runs full width, stacked. */}
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
        {caseStudies.map((study) => (
          <CaseStudyCard key={study.slug} study={study} wide />
        ))}
      </div>
    </section>
  )
}

/**
 * Case cover with a hover card (shadcn HoverCard on Base UI) showing the client name.
 * The card follows the cursor across the image, sitting just below and to the right of it.
 */
function CoverHoverCard({ study, className }: { study: CaseStudy; className?: string }) {
  // The card is anchored to a point at the cursor; a new anchor on each move repositions it.
  const [point, setPoint] = useState({ x: 0, y: 0 })
  const frame = useRef(0)
  const anchor = useMemo(
    () => ({ getBoundingClientRect: () => new DOMRect(point.x, point.y, 0, 0) }),
    [point],
  )
  return (
    <HoverCard>
      <HoverCardTrigger
        delay={150}
        closeDelay={0}
        render={<div className="relative block" />}
        onPointerMove={(e) => {
          const { clientX: x, clientY: y } = e
          cancelAnimationFrame(frame.current)
          frame.current = requestAnimationFrame(() => setPoint({ x, y }))
        }}
        onPointerEnter={(e) => setPoint({ x: e.clientX, y: e.clientY })}
      >
        <Cover study={study} className={className} />
      </HoverCardTrigger>
      <HoverCardContent
        anchor={anchor}
        side="bottom"
        align="start"
        alignOffset={14}
        sideOffset={14}
        className="pointer-events-none w-auto bg-background/50 px-3 py-1.5 font-medium shadow-sm ring-white/40 backdrop-blur-lg backdrop-saturate-150"
      >
        {study.shortName ?? study.client.split(" · ")[0]}
      </HoverCardContent>
    </HoverCard>
  )
}

/**
 * Shared-image morph: the cover that was clicked, so the case view can fly a copy of it
 * from the card into the modal's header image.
 */
let morphFrom: HTMLElement | null = null

function CaseStudyCard({ study, wide }: { study: CaseStudy; wide?: boolean }) {
  return (
    <Dialog>
      <DialogTrigger
        data-work-card
        onClick={(e) => {
          morphFrom = e.currentTarget.querySelector<HTMLElement>("[data-cover]")
        }}
        className={cn(
          "group/tile flex cursor-pointer flex-col gap-4 rounded-2xl text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          wide && "md:col-span-3",
        )}
      >
        <CoverHoverCard study={study} className={cn("aspect-[4/3]", wide && "md:aspect-[16/10]")} />
        <div className="flex items-start justify-between gap-4 px-1">
          <div>
            <h3 className="text-lg font-medium leading-snug tracking-tight">{study.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {[study.client, study.year].filter(Boolean).join(" · ")}
            </p>
          </div>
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
 * Experimental near full-screen modal: one narrow centred column, small type,
 * rounded images and generous space between blocks (after the dmcg.co reference).
 */
function FullscreenModal({ study }: { study: CaseStudy }) {
  return (
    <DialogContent className="flex h-[calc(100svh-2rem)] w-[calc(100vw-2rem)] max-w-none flex-col overflow-hidden rounded-2xl bg-background p-0 ring-0 sm:h-[calc(100svh-6rem)] sm:w-[calc(100vw-6rem)] sm:max-w-none">
      <FullscreenBody study={study} />
    </DialogContent>
  )
}

/** Mounted only while the modal is open, so the scroll effects can find their elements. */
function FullscreenBody({ study }: { study: CaseStudy }) {
  const scroller = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(motion.ok, () => {
        // Appear: text blocks and images rise and fade in as they scroll into view,
        // like the cards on the front page.
        gsap.set("[data-appear]", { y: 60, autoAlpha: 0 })
        ScrollTrigger.batch("[data-appear]", {
          scroller: scroller.current,
          start: "top 90%",
          once: true,
          onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", stagger: 0.12 }),
        })
        // The modal zooms in as it opens; measure again once it has settled.
        const t = gsap.delayedCall(0.3, () => ScrollTrigger.refresh())

        // Shared-image morph: a copy of the clicked card's cover flies from the card into the
        // header image, so it reads as the same image following you into the case.
        const from = morphFrom
        morphFrom = null
        const target = scroller.current?.querySelector<HTMLElement>("[data-case-header]")
        let clone: HTMLElement | null = null
        if (from && target) {
          const start = from.getBoundingClientRect()
          clone = from.cloneNode(true) as HTMLElement
          Object.assign(clone.style, {
            position: "fixed",
            left: `${start.left}px`,
            top: `${start.top}px`,
            width: `${start.width}px`,
            height: `${start.height}px`,
            margin: "0",
            zIndex: "60",
            pointerEvents: "none",
            transformOrigin: "0 0",
          })
          document.body.appendChild(clone)
          // The header image waits, fully placed, while the copy travels to it.
          gsap.set(target, { y: 0, autoAlpha: 0 })
          gsap.delayedCall(0.12, () => {
            if (!clone) return
            // Measured once the modal's own short zoom-in has finished.
            const end = target.getBoundingClientRect()
            gsap.to(clone, {
              x: end.left - start.left,
              y: end.top - start.top,
              scaleX: end.width / start.width,
              scaleY: end.height / start.height,
              borderRadius: 12 / (end.width / start.width),
              duration: 0.7,
              ease: "power3.inOut",
              onComplete: () => {
                gsap.set(target, { autoAlpha: 1 })
                clone?.remove()
                clone = null
              },
            })
          })
        }

        return () => {
          t.kill()
          clone?.remove()
        }
      })
    },
    { scope: scroller },
  )

  const facts = [
    ["Role", study.role],
    ["Client", study.client],
    ["Team", study.team],
    ...(study.year ? [["Year", study.year]] : []),
  ]
  return (
    <div
      ref={scroller}
      className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
        <article className="mx-auto grid w-full max-w-[1106px] gap-28 text-black px-5 pt-20 pb-40 sm:gap-40 sm:pt-28">
          <header className="grid gap-12">
            <div className="mx-auto grid w-full max-w-[553px] justify-items-center gap-2 text-center text-sm">
              <DialogTitle className="text-3xl font-bold tracking-tight text-balance text-black sm:text-4xl">{study.title}</DialogTitle>
              <DialogDescription className="order-first text-sm text-[#595959]">
                {[study.client, study.year].filter(Boolean).join(" · ")}
              </DialogDescription>
            </div>
            <div data-case-header>
              {study.headerImage ? (
                <img
                  src={asset(study.slug, study.headerImage)}
                  alt=""
                  className="aspect-[16/10] w-full rounded-xl bg-muted object-cover"
                />
              ) : (
                <Cover study={study} className="aspect-[16/10] rounded-xl" />
              )}
            </div>
          </header>

          <Prose>
            <p>{study.problem}</p>
            {study.process.length > 0 && (
              <ol className="list-decimal pl-4">
                {study.process.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            )}
            <dl className="grid grid-cols-[5rem_1fr] gap-x-4 gap-y-1 pt-2">
              {facts.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="font-bold text-foreground">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
              {study.outcome.map((o) => (
                <div key={o.label} className="contents">
                  <dt className="font-bold text-foreground">{o.value}</dt>
                  <dd>{o.label}</dd>
                </div>
              ))}
            </dl>
          </Prose>

          {study.sections?.map((section) => (
            <section key={section.heading} className="grid gap-28 sm:gap-40">
              <Prose>
                <h3 className="font-bold text-black">{section.heading}</h3>
                {section.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </Prose>
              {section.images.length > 0 && <Gallery study={study} images={section.images} captions={false} />}
            </section>
          ))}

          {study.images.length > 0 && <Gallery study={study} images={study.images} captions={false} />}
        </article>
    </div>
  )
}

/** Small, narrow text block used by the full-screen layout. */
function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div data-prose data-appear className="mx-auto grid w-full max-w-[553px] gap-4 text-[15px] leading-relaxed text-pretty text-[#595959]">
      {children}
    </div>
  )
}

function Cover({ study, className }: { study: CaseStudy; className?: string }) {
  const img = study.coverImage
  return (
    <div
      data-cover
      className={cn("relative overflow-hidden rounded-2xl bg-muted", className)}
      style={img ? { backgroundColor: img.bg } : undefined}
    >
      {img?.photo ? (
        // A full-bleed photo that fills the card, cropped from the given position.
        <img
          src={asset(study.slug, img.src)}
          alt=""
          style={{ objectPosition: img.position ?? "50% 50%" }}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover/tile:scale-[1.03]"
        />
      ) : img ? (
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
function Gallery({
  study,
  images,
  captions = true,
}: {
  study: CaseStudy
  images: CaseImage[]
  captions?: boolean
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {images.map((img, i) => (
        <figure key={i} data-appear className={cn("grid gap-2", img.wide !== false && "sm:col-span-2", img.wide === false && "sm:h-full")}>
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
              // Half-width images in a pair fill the row height, cropping the sides, so both match.
              className={cn("w-full rounded-xl bg-muted", img.wide === false && "sm:h-full sm:object-cover")}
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
          {captions && img.caption && <figcaption className="text-sm text-muted-foreground">{img.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}
