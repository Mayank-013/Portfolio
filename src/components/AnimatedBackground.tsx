'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Monochrome charcoal moods, soft white light shifts only */
const LAYERS = [
  {
    id: 'hero',
    trigger: '#hero',
    bg: `
      radial-gradient(ellipse 70% 50% at 75% 15%, rgba(255,255,255,0.06) 0%, transparent 55%),
      radial-gradient(ellipse 50% 40% at 15% 80%, rgba(255,255,255,0.03) 0%, transparent 50%)
    `,
    base: '#0a0a0a',
  },
  {
    id: 'services',
    trigger: '#services',
    bg: `
      radial-gradient(ellipse 65% 50% at 25% 20%, rgba(255,255,255,0.05) 0%, transparent 55%),
      radial-gradient(ellipse 45% 40% at 80% 70%, rgba(255,255,255,0.03) 0%, transparent 50%)
    `,
    base: '#0b0b0b',
  },
  {
    id: 'stats',
    trigger: '#stats',
    bg: `
      radial-gradient(ellipse 70% 50% at 65% 12%, rgba(255,255,255,0.055) 0%, transparent 55%),
      radial-gradient(ellipse 45% 40% at 20% 75%, rgba(255,255,255,0.025) 0%, transparent 50%)
    `,
    base: '#0c0c0c',
  },
  {
    id: 'product',
    trigger: '#product-stats',
    bg: `
      radial-gradient(ellipse 65% 45% at 50% 5%, rgba(255,255,255,0.05) 0%, transparent 55%),
      radial-gradient(ellipse 50% 45% at 80% 60%, rgba(255,255,255,0.035) 0%, transparent 52%)
    `,
    base: '#0a0a0a',
  },
  {
    id: 'integrations',
    trigger: '#integrations',
    bg: `
      radial-gradient(ellipse 65% 50% at 40% 18%, rgba(255,255,255,0.045) 0%, transparent 55%),
      radial-gradient(ellipse 50% 40% at 85% 75%, rgba(255,255,255,0.03) 0%, transparent 50%)
    `,
    base: '#0b0b0b',
  },
  {
    id: 'cta',
    trigger: '#final-cta',
    bg: `
      radial-gradient(ellipse 80% 55% at 50% 45%, rgba(255,255,255,0.05) 0%, transparent 58%)
    `,
    base: '#0a0a0a',
  },
]

export function AnimatedBackground() {
  const layerRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      layerRefs.current.forEach((el, i) => {
        if (!el) return
        gsap.set(el, {
          opacity: i === 0 ? 1 : 0,
          scale: 1,
          filter: 'blur(0px)',
        })
      })

      if (reduced) {
        LAYERS.forEach((layer, i) => {
          ScrollTrigger.create({
            trigger: layer.trigger,
            start: 'top 55%',
            end: 'bottom 45%',
            onToggle: (self) => {
              if (!self.isActive) return
              layerRefs.current.forEach((el, j) => {
                if (el) gsap.set(el, { opacity: j === i ? 1 : 0 })
              })
            },
          })
        })
        return
      }

      for (let i = 0; i < LAYERS.length - 1; i++) {
        const current = layerRefs.current[i]
        const next = layerRefs.current[i + 1]
        const nextTrigger = LAYERS[i + 1].trigger

        ScrollTrigger.create({
          trigger: nextTrigger,
          start: 'top 95%',
          end: 'top 18%',
          scrub: 2.2,
          onUpdate: (self) => {
            const p = self.progress
            const eased = p * p * (3 - 2 * p)
            if (current) {
              gsap.set(current, {
                opacity: 1 - eased,
                scale: 1 + eased * 0.03,
              })
            }
            if (next) {
              gsap.set(next, {
                opacity: eased,
                scale: 1.03 - eased * 0.03,
              })
            }
          },
        })
      }
    })

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 200)
    return () => {
      window.clearTimeout(t)
      ctx.revert()
    }
  }, [])

  return (
    <>
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[#0a0a0a]" />

        {LAYERS.map((layer, i) => (
          <div
            key={layer.id}
            ref={(el) => { layerRefs.current[i] = el }}
            className="absolute inset-0 will-change-[opacity,transform,filter]"
            style={{
              background: `${layer.bg}, ${layer.base}`,
              opacity: i === 0 ? 1 : 0,
              transformOrigin: 'center center',
            }}
          />
        ))}

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 65% at 50% 40%, transparent 40%, rgba(0,0,0,0.55) 100%)',
          }}
        />

        <div
          className="absolute inset-x-0 top-0 h-36"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), transparent)',
          }}
        />
      </div>

      <div className="site-grain" aria-hidden="true" />
    </>
  )
}
