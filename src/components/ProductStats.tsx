'use client'
import { useEffect, useRef, useState } from 'react'
import { animate, stagger } from 'animejs'
import { useReducedMotion } from 'motion/react'
import { ButtonLink } from './ui/Button'

type AnimeHandle = { pause: () => void; cancel?: () => void }

export function ProductStats() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const loadRef = useRef<HTMLSpanElement>(null)
  const slaRef = useRef<HTMLSpanElement>(null)
  const tokenRef = useRef<HTMLSpanElement>(null)
  const growthRef = useRef<HTMLSpanElement>(null)
  const ringRef = useRef<SVGCircleElement>(null)
  const needleRef = useRef<SVGLineElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const chartBarsRef = useRef<HTMLDivElement>(null)
  const ticksRef = useRef<SVGGElement>(null)
  const [started, setStarted] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setStarted(true)
      },
      { threshold: 0.12, rootMargin: '0px 0px -5% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return

    const cards = cardsRef.current?.querySelectorAll<HTMLElement>('.pstat') ?? []
    const anims: AnimeHandle[] = []

    const setFinal = () => {
      if (loadRef.current) loadRef.current.textContent = '98.7'
      if (slaRef.current) slaRef.current.textContent = '99.99'
      if (tokenRef.current) tokenRef.current.textContent = '8.4'
      if (growthRef.current) growthRef.current.textContent = '82'
      if (barRef.current) barRef.current.style.width = '82%'
      if (ringRef.current) {
        const circ = 2 * Math.PI * 52
        const arc = circ * 0.75
        ringRef.current.style.strokeDasharray = `${arc} ${circ}`
        ringRef.current.style.strokeDashoffset = `${arc * (1 - 0.987)}`
      }
      if (needleRef.current) {
        needleRef.current.style.transformOrigin = '60px 60px'
        needleRef.current.style.transform = 'rotate(118deg)'
      }
      chartBarsRef.current?.querySelectorAll<HTMLElement>('.token-bar').forEach((b, i) => {
        const heights = [38, 55, 48, 72, 64, 88, 76, 92]
        b.style.height = `${heights[i]}%`
      })
    }

    if (reduce) {
      cards.forEach((c) => {
        c.style.opacity = '1'
        c.style.transform = 'none'
      })
      setFinal()
      return
    }

    cards.forEach((c) => {
      c.style.opacity = '0'
      c.style.transform = 'translateY(28px)'
    })

    anims.push(
      animate(cards, {
        opacity: [0, 1],
        translateY: [28, 0],
        duration: 900,
        delay: stagger(110),
        ease: 'outExpo',
      })
    )

    // Count-ups
    const counters = [
      { el: loadRef, target: 98.7, decimals: 1, delay: 180 },
      { el: slaRef, target: 99.99, decimals: 2, delay: 260 },
      { el: tokenRef, target: 8.4, decimals: 1, delay: 340 },
      { el: growthRef, target: 82, decimals: 0, delay: 420 },
    ]

    counters.forEach(({ el, target, decimals, delay }) => {
      const proxy = { v: 0 }
      anims.push(
        animate(proxy, {
          v: target,
          duration: 1800,
          delay,
          ease: 'outExpo',
          onUpdate: () => {
            if (el.current) el.current.textContent = proxy.v.toFixed(decimals)
          },
          onComplete: () => {
            if (el.current) el.current.textContent = target.toFixed(decimals)
          },
        })
      )
    })

    // Speedometer arc draw (270° gauge)
    if (ringRef.current) {
      const circ = 2 * Math.PI * 52
      const arc = circ * 0.75
      ringRef.current.style.strokeDasharray = `${arc} ${circ}`
      ringRef.current.style.strokeDashoffset = `${arc}`
      anims.push(
        animate(ringRef.current, {
          strokeDashoffset: arc * (1 - 0.987),
          duration: 2000,
          delay: 200,
          ease: 'outExpo',
        })
      )
    }

    // Needle sweep across gauge
    if (needleRef.current) {
      const needle = needleRef.current
      needle.style.transformOrigin = '60px 60px'
      needle.style.transform = 'rotate(-120deg)'
      const proxy = { deg: -120 }
      anims.push(
        animate(proxy, {
          deg: 118, // ~98.7% of -120 → +135 range (270° span)
          duration: 2100,
          delay: 160,
          ease: 'outExpo',
          onUpdate: () => {
            needle.style.transform = `rotate(${proxy.deg}deg)`
          },
        })
      )
    }

    // SLA tick marks pulse in
    if (ticksRef.current) {
      const ticks = ticksRef.current.querySelectorAll('line')
      ticks.forEach((t) => {
        ;(t as SVGElement).style.opacity = '0'
      })
      anims.push(
        animate(ticks, {
          opacity: [0, 1],
          duration: 600,
          delay: stagger(28, { start: 400 }),
          ease: 'outQuad',
        })
      )
    }

    // Token bar chart rise
    const bars = chartBarsRef.current?.querySelectorAll<HTMLElement>('.token-bar')
    if (bars?.length) {
      const heights = [38, 55, 48, 72, 64, 88, 76, 92]
      bars.forEach((b) => {
        b.style.height = '0%'
      })
      bars.forEach((b, i) => {
        anims.push(
          animate(b, {
            height: `${heights[i]}%`,
            duration: 1200,
            delay: 380 + i * 70,
            ease: 'outExpo',
          })
        )
      })
    }

    // Growth bar fill
    if (barRef.current) {
      barRef.current.style.width = '0%'
      anims.push(
        animate(barRef.current, {
          width: '82%',
          duration: 1600,
          delay: 480,
          ease: 'outExpo',
        })
      )
    }

    // Soft idle pulse on ring after settle, skipped for perf (kept static)
    return () => {
      anims.forEach((a) => a.pause())
    }
  }, [started, reduce])

  return (
    <section id="product-stats" ref={sectionRef} className="section-pad relative cv-auto contain-section">
      <div className="container-armory">
        <div className="mb-12 max-w-[52ch]">
          <p className="label-caps mb-4">Operating metrics</p>
          <h2 className="display-lg mb-4 text-white">Reliability I measure</h2>
          <p className="leading-relaxed text-zinc-400">
            I track pipeline health, SLO adherence, and incident throughput the same way I ship
            them, with dashboards teams can trust when pages fire at 2 a.m.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* System Load, speedometer */}
          <div className="pstat glass-card flex flex-col items-center gap-6 rounded-3xl p-6 sm:flex-row md:p-8">
            <div className="relative h-[150px] w-[150px] shrink-0">
              <svg viewBox="0 0 120 120" className="h-full w-full">
                {/* Track */}
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="rgba(255,255,255,0.07)"
                  strokeWidth="7"
                  strokeDasharray={`${2 * Math.PI * 52 * 0.75} ${2 * Math.PI * 52}`}
                  strokeDashoffset={2 * Math.PI * 52 * 0.125}
                  transform="rotate(135 60 60)"
                  strokeLinecap="round"
                />
                {/* Progress arc */}
                <circle
                  ref={ringRef}
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="7"
                  strokeLinecap="round"
                  transform="rotate(135 60 60)"
                  strokeDasharray={`${2 * Math.PI * 52 * 0.75} ${2 * Math.PI * 52}`}
                />
                {/* Tick marks */}
                {Array.from({ length: 9 }).map((_, i) => {
                  const a = ((135 + i * 30) * Math.PI) / 180
                  const x1 = 60 + Math.cos(a) * 42
                  const y1 = 60 + Math.sin(a) * 42
                  const x2 = 60 + Math.cos(a) * 48
                  const y2 = 60 + Math.sin(a) * 48
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="rgba(255,255,255,0.25)"
                      strokeWidth="1.2"
                    />
                  )
                })}
                {/* Needle */}
                <line
                  ref={needleRef}
                  x1="60"
                  y1="60"
                  x2="60"
                  y2="22"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ transformOrigin: '60px 60px' }}
                />
                <circle cx="60" cy="60" r="4" fill="#ffffff" />
                <circle cx="60" cy="60" r="2" fill="#0a0a0a" />
              </svg>
              <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
                <span className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
                  Load
                </span>
              </div>
            </div>
            <div className="w-full">
              <p className="label-caps mb-2">System Load</p>
              <p className="mb-1 text-lg font-semibold text-white">Cluster &amp; CI headroom</p>
              <p className="mb-4 text-[2rem] font-bold tabular-nums tracking-tight text-white">
                <span ref={loadRef}>0</span>
                <span className="text-white/60">%</span>
              </p>
              <div className="flex flex-wrap gap-2 font-mono text-[10px] text-zinc-500">
                <span className="rounded-md border border-white/8 px-2 py-1">Core Systems</span>
                <span className="rounded-md border border-white/8 px-2 py-1">CACHE</span>
                <span className="rounded-md border border-white/8 px-2 py-1">UPTIME</span>
              </div>
            </div>
          </div>

          {/* SLA, large number + tick gauge */}
          <div className="pstat glass-card flex min-h-[200px] flex-col justify-between rounded-3xl p-6 md:p-8">
            <div>
              <p className="label-caps mb-2">SLA Response</p>
              <p className="mb-4 text-sm text-zinc-400">Production SLO tracking</p>
            </div>
            <div>
              <p className="mb-5 text-[3.2rem] font-bold tracking-tight text-white tabular-nums">
                <span ref={slaRef}>0</span>
                <span className="text-white/70">%</span>
              </p>
              <svg viewBox="0 0 280 28" className="w-full" aria-hidden="true">
                <g ref={ticksRef}>
                  {Array.from({ length: 28 }).map((_, i) => (
                    <line
                      key={i}
                      x1={4 + i * 10}
                      y1={i % 4 === 0 ? 4 : 10}
                      x2={4 + i * 10}
                      y2={24}
                      stroke={i < 27 ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.2)'}
                      strokeWidth={i % 4 === 0 ? 1.5 : 1}
                    />
                  ))}
                </g>
              </svg>
            </div>
          </div>

          {/* Token Usage, bar chart */}
          <div className="pstat glass-card rounded-3xl p-6 md:p-8">
            <p className="label-caps mb-2">Event throughput</p>
            <p className="mb-5 text-sm text-zinc-400">Logs &amp; alerts processed monthly</p>
            <div className="mb-5 flex items-end justify-between gap-4">
              <p className="text-[3rem] font-bold text-white tabular-nums">
                <span ref={tokenRef}>0</span>
                <span className="text-neutral-400">M</span>
              </p>
              <div
                ref={chartBarsRef}
                className="flex h-16 flex-1 items-end justify-end gap-1.5"
                aria-hidden="true"
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="token-bar w-2 rounded-sm bg-white/80 sm:w-2.5"
                    style={{ height: '0%' }}
                  />
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3 font-mono text-[10px] text-zinc-500">
              <span>TOTAL QUERIES</span>
              <span className="text-zinc-700">·</span>
              <span>Active pipelines</span>
            </div>
          </div>

          {/* Growth Vector, progress bar */}
          <div className="pstat glass-card flex flex-col justify-between rounded-3xl p-6 md:p-8">
            <div>
              <p className="label-caps mb-2">MTTR improvement</p>
              <p className="mb-4 text-sm text-zinc-400">Mean time to recover, 30-day trend</p>
              <p className="mb-1 text-[2.6rem] font-bold text-white tabular-nums">
                <span ref={growthRef}>0</span>
                <span className="text-neutral-300">%</span>
              </p>
              <p className="mb-5 font-mono text-[11px] text-zinc-600">NET GROWTH</p>
            </div>
            <div>
              <div className="mb-3 h-2 overflow-hidden rounded-full bg-white/8">
                <div
                  ref={barRef}
                  className="h-full rounded-full bg-white"
                  style={{ width: '0%' }}
                />
              </div>
              <p className="text-[12px] text-zinc-500">Automation and runbooks closing the loop faster.</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <ButtonLink href="#final-cta" variant="primary" size="lg">
            Get in touch
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
