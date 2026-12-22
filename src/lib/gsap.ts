import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, useGSAP)

/** Media queries used with gsap.matchMedia so motion respects user settings. */
export const motion = {
  ok: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
}

export { gsap, ScrollTrigger, SplitText, useGSAP }

/** Resting opacity of words before the scroll lights them. */
export const FLICKER_DIM = 0.15

/**
 * Highlight flicker: each word flickers on as it scrolls into the screen, stays lit
 * through the middle, and flickers out near the top. Scrubbed by each word's own
 * position, with a small random offset so a line never changes as one block.
 * Call inside gsap.matchMedia(motion.ok) so it stays off for reduced motion.
 */
export function wordFlicker(words: Element[], scroller?: Element | null) {
  words.forEach((word) => {
    const offset = gsap.utils.random(-0.06, 0.06)
    gsap
      .timeline({
        scrollTrigger: {
          trigger: word,
          scroller: scroller ?? undefined,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.3,
        },
        defaults: { easeEach: "steps(1)", ease: "none" },
      })
      .set(word, { opacity: FLICKER_DIM }, 0)
      .to(word, { keyframes: { opacity: [FLICKER_DIM, 0.7, 0.3, 1] }, duration: 0.12 }, 0.1 + offset)
      .to(word, { keyframes: { opacity: [1, 0.4, 0.85, FLICKER_DIM] }, duration: 0.12 }, 0.8 + offset)
      .set({}, {}, 1) // timeline length 1, so positions read as scroll progress
  })
}
