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
const SCALE = 1.93
/** How much faster the shader runs while the pointer is over it. */
const HOVER_BOOST = 4
/** How much bigger the gradient pattern gets while the pointer is over it. */
const HOVER_SCALE = 1.6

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

  // Hover: ease the speed up while the pointer is over the image, and back down after.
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

  return (
    <div
      onPointerEnter={() => easeTo(SPEED * HOVER_BOOST, SCALE * HOVER_SCALE)}
      onPointerLeave={() => easeTo(SPEED, SCALE)}
      className={cn("relative isolate aspect-square w-full overflow-hidden rounded-2xl", className)}>
      <div
        className="absolute inset-0 bg-cover bg-[position:50%] saturate-0 mix-blend-saturation"
        style={{ backgroundImage: `url(${IMAGE})` }}
      />
      <GrainGradient
        speed={reduced ? 0 : speed}
        scale={scale}
        rotation={0}
        offsetX={0}
        offsetY={0}
        softness={0.5}
        intensity={0.5}
        noise={0.9}
        shape="corners"
        frame={31210344.167801153}
        // Greyscale versions of Paper's #7300FF, #EBA8FF, #00BFFF, #4761BC (same brightness).
        colors={["#3F3F3F", "#C6C6C6", "#8D8D8D", "#646464"]}
        colorBack="#00000000"
        className="absolute inset-0 size-full opacity-70 mix-blend-screen"
        style={{ backgroundColor: "#000000" }}
      />
    </div>
  )
}
