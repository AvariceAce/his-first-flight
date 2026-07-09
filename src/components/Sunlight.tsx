import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'

/* ------------------------------------------------------------------ */
/* Easing curves                                                        */
/* ------------------------------------------------------------------ */

const CINEMATIC_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1]
const BREATHING_EASE: [number, number, number, number] = [0.45, 0, 0.55, 1]

/* ------------------------------------------------------------------ */
/* Gradient definitions                                                 */
/* ------------------------------------------------------------------ */

/**
 * Layer 1 — Ambient golden warmth.
 * Barely visible. Its only purpose is to make the hero feel less flat.
 * The background must still remain black.
 */
const AMBIENT_GRADIENT = `
  radial-gradient(
    ellipse 75% 55% at 78% 5%,
    rgba(255, 215, 155, 0.045) 0%,
    rgba(255, 195, 130, 0.025) 25%,
    rgba(255, 185, 115, 0.01) 45%,
    transparent 65%
  )
`

/**
 * Layer 2 — Individual sunlight rays.
 * Each ray is a narrow div originating from the upper-right corner
 * (slightly left of the credits) and traveling diagonally downward
 * toward the terrarium. Parallel angles, varied width/intensity/blur,
 * with dark gaps between them for a natural window-light look.
 */

interface Ray {
  angle: number       // rotation in degrees (negative = ccw from horizontal-right)
  width: number       // ray div width in px
  intensity: number   // peak opacity of the warm golden color
  blur: number        // CSS blur in px
  offsetX: number     // horizontal shift from base origin (px, positive = left)
  offsetY: number     // vertical shift from base origin (%)
}

const RAYS: Ray[] = [
  // — Center (main) ray — strongest, medium width —
  { angle: -42, width: 38,  intensity: 0.28, blur: 4, offsetX: 0,   offsetY: 0 },
  // — Rays spreading to the left (wider gaps between them) —
  { angle: -43, width: 22,  intensity: 0.14, blur: 5, offsetX: 30,  offsetY: 6 },
  { angle: -44, width: 14,  intensity: 0.07, blur: 4, offsetX: 54,  offsetY: 13 },
  { angle: -45, width: 10,  intensity: 0.04, blur: 3, offsetX: 74,  offsetY: 19 },
  // — Rays spreading to the right —
  { angle: -41, width: 48,  intensity: 0.11, blur: 6, offsetX: -24, offsetY: -5 },
  { angle: -40, width: 28,  intensity: 0.17, blur: 5, offsetX: -48, offsetY: -11 },
  { angle: -39, width: 18,  intensity: 0.07, blur: 5, offsetX: -68, offsetY: -18 },
]

/** Base origin: upper-right, slightly left of the credits (credit is at right-6) */
const BASE_RIGHT = 40  // px from right edge
const BASE_TOP = -8    // % from top (above viewport so sun source stays hidden)

/** Build the inline style for a single ray element */
function rayStyle(ray: Ray) {
  return {
    position: 'absolute',
    right: `${BASE_RIGHT + ray.offsetX}px`,
    top: `${BASE_TOP + ray.offsetY}%`,
    width: ray.width,
    height: '220%',
    transformOrigin: 'right top',
    transform: `rotate(${ray.angle}deg)`,
    background: `
      radial-gradient(
        ellipse ${ray.width * 2.5}% 100% at 50% 0%,
        rgba(255, 237, 178, ${ray.intensity}) 0%,
        rgba(255, 217, 148, ${ray.intensity * 0.38}) 10%,
        rgba(255, 197, 122, ${ray.intensity * 0.14}) 22%,
        rgba(255, 187, 112, ${ray.intensity * 0.05}) 35%,
        transparent 48%
      )
    `,
    filter: `blur(${ray.blur}px)`,
    mixBlendMode: 'screen' as const,
    pointerEvents: 'none' as const,
    willChange: 'transform',
  }
}

/**
 * Layer 3a — Glass terrarium reflection.
 * Angled linear highlight that mimics sunlight catching curved glass.
 * The thin bright band creates the illusion of a rim reflection.
 */
const GLASS_REFLECTION = `
  /* — Rim light — diagonal reflection streak across the glass — */
  linear-gradient(
    310deg,
    transparent 38%,
    rgba(255, 252, 240, 0.07) 43%,
    rgba(255, 248, 225, 0.14) 45%,
    rgba(255, 250, 235, 0.08) 47%,
    rgba(255, 252, 240, 0.03) 49%,
    transparent 54%
  ),
  /* — Glass edge bloom — soft glow along illuminated edges — */
  radial-gradient(
    ellipse 32% 22% at 53% 43%,
    rgba(255, 250, 230, 0.08) 0%,
    rgba(255, 240, 210, 0.035) 28%,
    rgba(255, 230, 195, 0.015) 50%,
    transparent 70%
  ),
  /* — Secondary catch light — tiny sparkle spot — */
  radial-gradient(
    ellipse 12% 8% at 58% 42%,
    rgba(255, 255, 245, 0.12) 0%,
    rgba(255, 248, 225, 0.05) 30%,
    transparent 60%
  )
`

/**
 * Layer 3b — Log / wood warm highlight.
 * Where the sunlight reaches the terrarium floor / log area.
 */
const LOG_HIGHLIGHT = `
  radial-gradient(
    ellipse 22% 12% at 48% 62%,
    rgba(255, 228, 175, 0.07) 0%,
    rgba(255, 215, 155, 0.035) 30%,
    rgba(255, 200, 140, 0.015) 55%,
    transparent 75%
  )
`

/**
 * Layer 3c — Butterfly catch light.
 * Subtle shimmer zone in the beam path where butterflies catch the light.
 */
const BUTTERFLY_CATCH = `
  radial-gradient(
    ellipse 16% 18% at 64% 22%,
    rgba(255, 252, 235, 0.10) 0%,
    rgba(255, 242, 215, 0.05) 25%,
    rgba(255, 235, 200, 0.02) 50%,
    transparent 70%
  )
`

/* ------------------------------------------------------------------ */
/* Particle system                                                      */
/* ------------------------------------------------------------------ */

interface Particle {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
  travelX: number
  travelY: number
  particleOpacity: number
}

function createParticles(): Particle[] {
  const items: Particle[] = []
  const count = 14
  for (let i = 0; i < count; i++) {
    items.push({
      id: i,
      x: 70 + Math.random() * 26,
      y: 8 + Math.random() * 30,
      size: 1 + Math.random() * 1.8,
      duration: 20 + Math.random() * 18,
      delay: Math.random() * 10,
      travelX: -60 - Math.random() * 140,
      travelY: 100 + Math.random() * 200,
      particleOpacity: 0.025 + Math.random() * 0.055,
    })
  }
  return items
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function Sunlight() {
  const [sceneReady, setSceneReady] = useState(false)
  const particles = useMemo(() => createParticles(), [])

  /* ——— 300 ms pause before the scene begins ——— */
  useEffect(() => {
    const t = setTimeout(() => setSceneReady(true), 300)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      {/* ============================================================ */}
      {/* Layer 1 – Ambient golden warmth                                */}
      {/* Barely visible. Prevents the hero from feeling flat.            */}
      {/* Uses absolute so it scrolls with the hero section.             */}
      {/* ============================================================ */}
      <motion.div
        className="absolute inset-0 z-[20] pointer-events-none will-change-transform"
        initial={{ opacity: 0 }}
        animate={sceneReady ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 2.5, ease: 'easeOut' }}
        style={{
          background: AMBIENT_GRADIENT,
          mixBlendMode: 'screen',
        }}
      />

      {/* ——— Ambient drift (continuous micro-breathing after settling) ——— */}
      <motion.div
        className="absolute inset-0 z-[20] pointer-events-none will-change-transform"
        initial={{ opacity: 0 }}
        animate={
          sceneReady
            ? {
                opacity: [0, 0.35, 0.42, 0.32, 0.38],
                y: [0, 0.5, -0.4, 0.3, 0],
              }
            : { opacity: 0 }
        }
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: BREATHING_EASE,
          repeatType: 'mirror',
          delay: 2.5,
        }}
        style={{
          background: AMBIENT_GRADIENT,
          mixBlendMode: 'screen',
        }}
      />

      {/* ============================================================ */}
      {/* Layer 2 – Individual sunlight rays                              */}
      {/* 7 parallel rays originating from upper-right, fanning down-left. */}
      {/* Each has unique width, intensity, blur — with dark gaps.        */}
      {/* ============================================================ */}
      <motion.div
        className="absolute inset-0 z-[21] pointer-events-none"
        style={{ overflow: 'hidden' }}
        initial={{ opacity: 0, scale: 0.94, x: -4, y: -2 }}
        animate={
          sceneReady
            ? { opacity: 1, scale: 1, x: 0, y: 0 }
            : { opacity: 0, scale: 0.94, x: -4, y: -2 }
        }
        transition={{
          duration: 1.8,
          ease: CINEMATIC_EASE,
        }}
      >
        {RAYS.map((ray, i) => (
          <div key={i} style={rayStyle(ray)} />
        ))}
      </motion.div>

      {/* ——— Ray drift (continuous micro-movement after settling) ——— */}
      <motion.div
        className="absolute inset-0 z-[21] pointer-events-none"
        style={{ overflow: 'hidden' }}
        initial={{ opacity: 0 }}
        animate={
          sceneReady
            ? {
                opacity: [0, 0.5, 0.58, 0.44, 0.52],
                rotate: [0, 0.18, -0.1, 0.12, 0],
                x: [0, 1.8, -1, 1.2, 0],
                y: [0, -1, 0.5, -0.8, 0],
                scale: [1, 1.006, 0.997, 1.004, 1],
              }
            : { opacity: 0 }
        }
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: BREATHING_EASE,
          repeatType: 'mirror',
          delay: 2.8,
        }}
      >
        {RAYS.map((ray, i) => (
          <div key={`drift-${i}`} style={rayStyle(ray)} />
        ))}
      </motion.div>

      {/* ============================================================ */}
      {/* Layer 3a – Glass terrarium reflection                          */}
      {/* Angled rim light + edge bloom + catch light                    */}
      {/* Simulates sunlight hitting real curved glass.                  */}
      {/* ============================================================ */}
      <motion.div
        className="absolute inset-0 z-[22] pointer-events-none will-change-transform"
        initial={{ opacity: 0 }}
        animate={sceneReady ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 2.2, delay: 0.5, ease: CINEMATIC_EASE }}
        style={{
          background: GLASS_REFLECTION,
          mixBlendMode: 'screen',
        }}
      />

      {/* ——— Glass reflection drift (continuous) ——— */}
      <motion.div
        className="absolute inset-0 z-[22] pointer-events-none will-change-transform"
        initial={{ opacity: 0 }}
        animate={
          sceneReady
            ? {
                opacity: [0, 0.35, 0.45, 0.3, 0.4],
                scale: [1, 1.02, 0.99, 1.015, 1],
              }
            : { opacity: 0 }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: BREATHING_EASE,
          repeatType: 'mirror',
          delay: 3.0,
        }}
        style={{
          background: GLASS_REFLECTION,
          mixBlendMode: 'screen',
        }}
      />

      {/* ============================================================ */}
      {/* Layer 3b – Glass sparkle / rim flash (one-shot)                 */}
      {/* A delicate catch-light that plays once when rays first hit.    */}
      {/* ============================================================ */}
      <motion.div
        className="absolute inset-0 z-[22] pointer-events-none will-change-transform"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={
          sceneReady
            ? {
                opacity: [0, 0.55, 0.15, 0.4, 0],
                scale: [0.92, 1.06, 0.96, 1.02, 0.92],
              }
            : { opacity: 0 }
        }
        transition={{
          duration: 3.2,
          delay: 1.2,
          ease: CINEMATIC_EASE,
        }}
        style={{
          background: `radial-gradient(
            ellipse 28% 14% at 52% 45%,
            rgba(255, 252, 235, 0.14) 0%,
            rgba(255, 242, 212, 0.06) 25%,
            rgba(255, 235, 200, 0.025) 50%,
            transparent 70%
          )`,
          mixBlendMode: 'screen',
        }}
      />

      {/* ============================================================ */}
      {/* Layer 3c – Log / wood warm highlight                           */}
      {/* Where the sunlight reaches the terrarium floor.                 */}
      {/* ============================================================ */}
      <motion.div
        className="absolute inset-0 z-[22] pointer-events-none will-change-transform"
        initial={{ opacity: 0 }}
        animate={sceneReady ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 2.8, delay: 0.6, ease: CINEMATIC_EASE }}
        style={{
          background: LOG_HIGHLIGHT,
          mixBlendMode: 'screen',
        }}
      />

      {/* ——— Log highlight drift (continuous) ——— */}
      <motion.div
        className="absolute inset-0 z-[22] pointer-events-none will-change-transform"
        initial={{ opacity: 0 }}
        animate={
          sceneReady
            ? {
                opacity: [0, 0.3, 0.38, 0.28, 0.33],
              }
            : { opacity: 0 }
        }
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: BREATHING_EASE,
          repeatType: 'mirror',
          delay: 3.5,
        }}
        style={{
          background: LOG_HIGHLIGHT,
          mixBlendMode: 'screen',
        }}
      />

      {/* ============================================================ */}
      {/* Layer 3d – Butterfly catch light                                */}
      {/* Subtle shimmer that pulses where butterflies fly through beam.  */}
      {/* ============================================================ */}
      <motion.div
        className="absolute inset-0 z-[22] pointer-events-none will-change-transform"
        initial={{ opacity: 0 }}
        animate={
          sceneReady
            ? {
                opacity: [0, 0.06, 0, 0.04, 0, 0.05, 0],
                y: [0, -6, 4, -3, 0, -5, 0],
              }
            : { opacity: 0 }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
          repeatType: 'mirror',
          delay: 3.0,
        }}
        style={{
          background: BUTTERFLY_CATCH,
          mixBlendMode: 'screen',
        }}
      />

      {/* ============================================================ */}
      {/* Layer 4 – Atmospheric dust particles                            */}
      {/* Extremely tiny floating dots drifting through the beam.         */}
      {/* Most users should never consciously notice them.               */}
      {/* ============================================================ */}
      {sceneReady && (
        <div
          className="absolute inset-0 z-[22] pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                background: 'rgba(255, 238, 205, 0.55)',
                boxShadow: '0 0 1px rgba(255, 225, 185, 0.15)',
                willChange: 'transform, opacity',
              }}
              initial={{ opacity: 0, x: 0, y: 0 }}
              animate={{
                opacity: [
                  0,
                  p.particleOpacity,
                  p.particleOpacity * 0.55,
                  p.particleOpacity * 0.3,
                  0,
                ],
                x: [
                  0,
                  p.travelX * 0.3,
                  p.travelX * 0.6,
                  p.travelX * 0.85,
                  p.travelX,
                ],
                y: [
                  0,
                  p.travelY * 0.3,
                  p.travelY * 0.6,
                  p.travelY * 0.85,
                  p.travelY,
                ],
                scale: [1, 1.35, 0.65, 1.15, 0.35],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay + 1.5,
                repeat: Infinity,
                ease: 'linear',
                repeatDelay: 4 + Math.random() * 8,
              }}
            />
          ))}
        </div>
      )}
    </>
  )
}
