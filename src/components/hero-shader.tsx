import { GrainGradient } from "@paper-design/shaders-react"
import { useEffect, useRef, useState } from "react"
import { gsap, motion } from "@/lib/gsap"
import { cn } from "@/lib/utils"

/**
 * Image with a GrainGradient shader on top, exported from Paper
 * (app.paper.design file 01MAE7966NM10J0YTHRGGCZ0ZK, frame aI, Dec 22, 2026)
 * and made responsive: it fills its square box instead of a fixed 602px.
 * The portrait is served from public/hero/portrait.webp.
 */
const IMAGE = `${import.meta.env.BASE_URL}hero/portrait.webp`

const SPEED = 2.51
const SCALE = 1.62
/** Resting position of the pattern, from Paper. */
const OFFSET = { x: 0.61, y: -0.38 }
/** How much faster the shader runs while the pointer is over it (a minor bump). */
const HOVER_BOOST = 1.5

export function HeroShader({ className }: { className?: string }) {
  // Stop the shader moving for visitors who turn off motion.
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(motion.reduced)
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  // Hover: ease the shader a little faster, and back after.
  const [speed, setSpeed] = useState(SPEED)
  const proxy = useRef({ v: SPEED })
  const easeTo = (v: number) => {
    if (reduced) return
    gsap.to(proxy.current, {
      v,
      duration: 1.2,
      ease: "power2.out",
      overwrite: true,
      onUpdate: () => setSpeed(proxy.current.v),
    })
  }
  useEffect(() => () => void gsap.killTweensOf(proxy.current), [])

  return (
    <div
      onPointerEnter={() => easeTo(SPEED * HOVER_BOOST)}
      onPointerLeave={() => easeTo(SPEED)}
      className={cn("relative isolate aspect-square w-full overflow-hidden rounded-2xl [clip-path:inset(0_round_1rem)] [transform:translateZ(0)]", className)}>
      <div
        className="absolute -inset-px rounded-2xl bg-cover bg-[position:50%] saturate-0 mix-blend-saturation"
        style={{ backgroundImage: `url(${IMAGE})` }}
      />
      <GrainGradient
        speed={reduced ? 0 : speed}
        scale={SCALE}
        rotation={0}
        offsetX={OFFSET.x}
        offsetY={OFFSET.y}
        softness={0.5}
        intensity={0.5}
        noise={0.9}
        shape="corners"
        frame={31210344.167801153}
        colors={["#7300FF", "#EBA8FF", "#00BFFF", "#4761BC"]}
        colorBack="#00000000"
        className="absolute inset-0 size-full overflow-hidden rounded-2xl opacity-70 mix-blend-screen"
      />
    </div>
  )
}
