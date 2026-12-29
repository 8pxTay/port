import { useEffect, useMemo, useRef, useState } from "react"
import { ArrowUpRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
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
        <EmailCopy />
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
        <span>© 2026</span>
        <span>{site.name}</span>
      </footer>
    </section>
  )
}

/**
 * The email address, with the same frosted label as the case covers following the cursor.
 * Clicking copies the address to the clipboard and the label confirms it.
 */
function EmailCopy() {
  const [point, setPoint] = useState({ x: 0, y: 0 })
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>(0)
  const anchor = useMemo(
    () => ({ getBoundingClientRect: () => new DOMRect(point.x, point.y, 0, 0) }),
    [point],
  )
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
    } catch {
      // Older browsers: copy through a hidden text field.
      const field = document.createElement("textarea")
      field.value = site.email
      field.style.position = "fixed"
      field.style.opacity = "0"
      document.body.appendChild(field)
      field.select()
      document.execCommand("copy")
      field.remove()
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <HoverCard>
      <HoverCardTrigger
        delay={0}
        closeDelay={0}
        render={<button type="button" />}
        onClick={copy}
        onPointerMove={(e) => setPoint({ x: e.clientX, y: e.clientY })}
        onPointerEnter={(e) => setPoint({ x: e.clientX, y: e.clientY })}
        onFocus={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          setPoint({ x: r.right, y: r.top + r.height / 2 })
        }}
        aria-label={`Copy ${site.email} to clipboard`}
        className="mt-6 block cursor-copy rounded-md text-left text-lg text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {site.email}
      </HoverCardTrigger>
      <HoverCardContent
        anchor={anchor}
        side="bottom"
        align="start"
        alignOffset={14}
        sideOffset={14}
        className="pointer-events-none w-auto bg-background/50 px-3 py-1.5 font-medium shadow-sm ring-white/40 backdrop-blur-lg backdrop-saturate-150"
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
      </HoverCardContent>
    </HoverCard>
  )
}
