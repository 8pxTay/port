import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { gsap, motion, useGSAP } from "@/lib/gsap"
import { site } from "@/content/site"

const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export function Header() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(motion.ok, () => {
        gsap.from(ref.current, { y: -24, autoAlpha: 0, duration: 0.6, ease: "power2.out", delay: 0.2 })
      })
    },
    { scope: ref },
  )

  return (
    <header
      ref={ref}
      className="sticky top-0 z-40 border-b border-transparent bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="text-sm font-semibold tracking-tight">
          {site.name}
        </a>
        <nav className="flex items-center gap-1">
          {nav.map((item) => (
            <Button key={item.href} variant="ghost" size="sm" render={<a href={item.href} />} nativeButton={false}>
              {item.label}
            </Button>
          ))}
        </nav>
      </div>
    </header>
  )
}
