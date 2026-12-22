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
/** How much bigger the gradient pattern gets while the pointer is over it. */
const HOVER_SCALE = 2.5
/** How far the pattern travels with the cursor: 2 = one box width from edge to edge. */
const FOLLOW = 2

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

  // Hover: ease the shader to a stop and scale the pattern up; resume on leave.
  const [speed, setSpeed] = useState(SPEED)
  const [scale, setScale] = useState(SCALE)
  const proxy = useRef({ v: SPEED, s: SCALE })
  const easeTo = (v: number, sc: number) => {
    if (reduced) return
    gsap.to(proxy.current, {
      v,
      s: sc,
      duration: 1.2,
      ease: "power2.out",
      overwrite: true,
      onUpdate: () => {
        setSpeed(proxy.current.v)
        setScale(proxy.current.s)
      },
    })
  }
  useEffect(() => () => void gsap.killTweensOf(proxy.current), [])

  // Follow: the pattern moves freely with the cursor while it's over the image.
  const [offset, setOffset] = useState(OFFSET)
  const follow = useRef({ ...OFFSET })
  const driftTo = (x: number, y: number, duration: number) => {
    if (reduced) return
    gsap.to(follow.current, {
      x,
      y,
      duration,
      ease: "power3.out",
      overwrite: true,
      onUpdate: () => setOffset({ ...follow.current }),
    })
  }
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    driftTo(OFFSET.x + nx * FOLLOW, OFFSET.y - ny * FOLLOW, 0.4)
  }
  useEffect(() => () => void gsap.killTweensOf(follow.current), [])

  return (
    <div
      onPointerEnter={() => easeTo(0, SCALE * HOVER_SCALE)}
      onPointerMove={onMove}
      onPointerLeave={() => {
        easeTo(SPEED, SCALE)
        driftTo(OFFSET.x, OFFSET.y, 1.2)
      }}
      className={cn("relative isolate aspect-square w-full overflow-hidden rounded-2xl [clip-path:inset(0_round_1rem)] [transform:translateZ(0)]", className)}>
      <div
        className="absolute -inset-px rounded-2xl bg-cover bg-[position:50%] saturate-0 mix-blend-saturation"
        style={{ backgroundImage: `url(${IMAGE})` }}
      />
      <GrainGradient
        speed={reduced ? 0 : speed}
        scale={scale}
        rotation={0}
        offsetX={offset.x}
        offsetY={offset.y}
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
