import { GrainGradient } from "@paper-design/shaders-react"
import { useEffect, useState } from "react"
import { motion } from "@/lib/gsap"
import { cn } from "@/lib/utils"

/**
 * Image with a GrainGradient shader on top, exported from Paper
 * (app.paper.design file 01MAE7966NM10J0YTHRGGCZ0ZK, Dec 22, 2026)
 * and made responsive: it fills its square box instead of a fixed 602px.
 * The portrait is served from public/hero/portrait.webp.
 */
const IMAGE = `${import.meta.env.BASE_URL}hero/portrait.webp`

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

  return (
    <div className={cn("relative isolate aspect-square w-full overflow-hidden rounded-2xl", className)}>
      <div
        className="absolute inset-0 bg-cover bg-[position:50%] saturate-0 mix-blend-saturation"
        style={{ backgroundImage: `url(${IMAGE})` }}
      />
      <GrainGradient
        speed={reduced ? 0 : 1.73}
        scale={1}
        rotation={0}
        offsetX={0}
        offsetY={0}
        softness={0.5}
        intensity={0.5}
        noise={0.9}
        shape="corners"
        frame={30861458.008803584}
        // Greyscale versions of Paper's #7300FF, #EBA8FF, #00BFFF, #4761BC (same brightness).
        colors={["#3F3F3F", "#C6C6C6", "#8D8D8D", "#646464"]}
        colorBack="#00000000"
        className="absolute inset-0 size-full opacity-70 mix-blend-screen"
        style={{ backgroundColor: "#000000" }}
      />
    </div>
  )
}
