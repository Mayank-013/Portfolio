'use client'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { animate } from 'animejs'
import { ButtonLink } from './ui/Button'
import { useGsapReveal } from '../hooks/useGsapReveal'

const STATS = [
  { value: 93, suffix: '%', label: 'MTTR reduction through automated remediation and runbooks.', decimals: 0 },
  { value: 1000, suffix: '+', label: 'Daily deploys sustained across production environments.', decimals: 0 },
  { value: 99.8, suffix: '%', label: 'Uptime for critical services I operate and maintain.', decimals: 1 },
  { value: 40, suffix: '%', label: 'Improvement in incident detection via observability and alerting.', decimals: 0 },
]

export function Stats() {
  const reduce = useReducedMotion()
  const headerRef = useGsapReveal<HTMLDivElement>()
  const gridRef = useRef<HTMLDivElement>(null)
  const valueRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setStarted(true)
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    if (reduce) {
      STATS.forEach((s, i) => {
        const el = valueRefs.current[i]
        if (el) el.textContent = `${s.value.toFixed(s.decimals)}${s.suffix}`
      })
      return
    }

    const anims = STATS.map((stat, i) => {
      const proxy = { v: 0 }
      return animate(proxy, {
        v: stat.value,
        duration: 1600,
        delay: i * 100,
        ease: 'outExpo',
        onUpdate: () => {
          const el = valueRefs.current[i]
          if (el) el.textContent = proxy.v.toFixed(stat.decimals)
        },
        onComplete: () => {
          const el = valueRefs.current[i]
          if (el) el.textContent = stat.value.toFixed(stat.decimals)
        },
      })
    })

    return () => { anims.forEach((a) => a.pause()) }
  }, [started, reduce])

  return (
    <section id="stats" className="section-pad relative cv-auto contain-section">
      <div className="container-armory">
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-14 opacity-0">
          <div className="max-w-[22ch] sm:max-w-[36ch]">
            <p className="label-caps mb-5">Statistics</p>
            <h2 className="display-lg text-white">
              Quantifiable impact across the systems I run.
            </h2>
            <p className="mt-4 text-zinc-400 leading-relaxed max-w-[44ch]">
              I measure success in recovery time, deploy velocity, and steady uptime.
            </p>
          </div>
          <ButtonLink href="#case-studies" variant="secondary" size="md">
            View Report
          </ButtonLink>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className="glass-card rounded-[22px] p-6 sm:p-7 min-h-[168px] flex flex-col justify-between"
            >
              <div className="flex items-baseline gap-0.5">
                <span
                  ref={(el) => { valueRefs.current[i] = el }}
                  className="text-[2.6rem] sm:text-[2.85rem] font-bold tracking-tight text-white tabular-nums"
                >
                  0
                </span>
                {!reduce && (
                  <span className="text-xl font-semibold text-white/70">{s.suffix}</span>
                )}
              </div>
              <p className="text-[0.85rem] text-zinc-500 leading-relaxed mt-6">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
