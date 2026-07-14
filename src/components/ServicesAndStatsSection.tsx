'use client'
import { useEffect, useRef, type JSX } from 'react'
import { animate, stagger } from 'animejs'
import { useReducedMotion } from 'motion/react'
import { NoiseOverlay } from './NoiseOverlay'
import { RiveAnimation } from './RiveAnimation'

type ServiceCard = {
  id: string
  title: string
  body: string
  Icon: () => JSX.Element
  floatDelay: number
  floatDuration: number
}

type StatItem = {
  id: string
  value: number
  suffix: string
  decimals: number
  description: string
}

function IconSecureGuard() {
  // Industry-standard: shield + lock (security / compliance)
  return (
    <svg className="service-icon h-full w-full" viewBox="0 0 160 140" fill="none" aria-hidden="true">
      <path
        className="service-icon-path"
        d="M80 22 L118 36 V68 C118 92 102 110 80 120 C58 110 42 92 42 68 V36 Z"
        stroke="white"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <rect
        className="service-icon-path"
        x="66"
        y="62"
        width="28"
        height="24"
        rx="3"
        stroke="white"
        strokeWidth="1.25"
      />
      <path
        className="service-icon-path"
        d="M72 62 V54 C72 49.6 75.6 46 80 46 C84.4 46 88 49.6 88 54 V62"
        stroke="white"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle className="service-icon-path" cx="80" cy="72" r="2.2" stroke="white" strokeWidth="1.15" />
      <path className="service-icon-path" d="M80 74.2 V80" stroke="white" strokeWidth="1.15" strokeLinecap="round" />
    </svg>
  )
}

function IconAgentBuild() {
  // Industry-standard: neural / agent graph (AI agents & workflows)
  return (
    <svg className="service-icon h-full w-full" viewBox="0 0 160 140" fill="none" aria-hidden="true">
      <circle className="service-icon-path" cx="80" cy="70" r="14" stroke="white" strokeWidth="1.35" />
      <circle className="service-icon-path" cx="80" cy="70" r="5" stroke="white" strokeWidth="1.2" />
      <circle className="service-icon-path" cx="38" cy="42" r="9" stroke="white" strokeWidth="1.25" />
      <circle className="service-icon-path" cx="122" cy="42" r="9" stroke="white" strokeWidth="1.25" />
      <circle className="service-icon-path" cx="34" cy="98" r="9" stroke="white" strokeWidth="1.25" />
      <circle className="service-icon-path" cx="126" cy="98" r="9" stroke="white" strokeWidth="1.25" />
      <circle className="service-icon-path" cx="80" cy="118" r="7" stroke="white" strokeWidth="1.2" />
      <path className="service-icon-path" d="M48 48 L68 62" stroke="white" strokeWidth="1.15" strokeLinecap="round" />
      <path className="service-icon-path" d="M112 48 L92 62" stroke="white" strokeWidth="1.15" strokeLinecap="round" />
      <path className="service-icon-path" d="M44 90 L68 78" stroke="white" strokeWidth="1.15" strokeLinecap="round" />
      <path className="service-icon-path" d="M116 90 L92 78" stroke="white" strokeWidth="1.15" strokeLinecap="round" />
      <path className="service-icon-path" d="M80 84 L80 111" stroke="white" strokeWidth="1.15" strokeLinecap="round" />
      <path
        className="service-icon-path"
        d="M74 64 L80 58 L86 64"
        stroke="white"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
      />
    </svg>
  )
}

function IconCloudScale() {
  // Industry-standard: cloud + scale arrows (infra / elasticity)
  return (
    <svg className="service-icon h-full w-full" viewBox="0 0 160 140" fill="none" aria-hidden="true">
      <path
        className="service-icon-path"
        d="M48 88 H112 C124 88 132 80 132 68 C132 56 123 49 112 49 C110 36 100 28 86 28 C74 28 64 35 60 45 C50 46 40 54 40 66 C40 78 48 88 48 88 Z"
        stroke="white"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        className="service-icon-path"
        d="M80 102 V128 M80 102 L72 110 M80 102 L88 110"
        stroke="white"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="service-icon-path"
        d="M56 112 H104"
        stroke="white"
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        className="service-icon-path"
        d="M64 120 H96"
        stroke="white"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  )
}

function IconDataMining() {
  // Industry-standard: database cylinder + signal bars (data pipelines / intel)
  return (
    <svg className="service-icon h-full w-full" viewBox="0 0 160 140" fill="none" aria-hidden="true">
      <ellipse className="service-icon-path" cx="62" cy="36" rx="28" ry="11" stroke="white" strokeWidth="1.35" />
      <path className="service-icon-path" d="M34 36 V92" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
      <path className="service-icon-path" d="M90 36 V92" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
      <ellipse className="service-icon-path" cx="62" cy="92" rx="28" ry="11" stroke="white" strokeWidth="1.3" />
      <ellipse className="service-icon-path" cx="62" cy="54" rx="28" ry="11" stroke="white" strokeWidth="1.15" opacity="0.85" />
      <ellipse className="service-icon-path" cx="62" cy="72" rx="28" ry="11" stroke="white" strokeWidth="1.15" opacity="0.85" />
      <path
        className="service-icon-path"
        d="M108 48 V100 M108 48 L100 56 M108 48 L116 56"
        stroke="white"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path className="service-icon-path" d="M118 70 H140" stroke="white" strokeWidth="3.2" strokeLinecap="round" />
      <path className="service-icon-path" d="M118 82 H134" stroke="white" strokeWidth="3.2" strokeLinecap="round" opacity="0.75" />
      <path className="service-icon-path" d="M118 94 H128" stroke="white" strokeWidth="3.2" strokeLinecap="round" opacity="0.5" />
    </svg>
  )
}

const CARDS: ServiceCard[] = [
  {
    id: 'secure-guard',
    title: 'Secure by default',
    body: 'IAM, TLS, policy gates, and secrets management baked into every layer I ship.',
    Icon: IconSecureGuard,
    floatDelay: 0,
    floatDuration: 3800,
  },
  {
    id: 'agent-build',
    title: 'AI in the loop',
    body: 'LLM tools in CI, RAG pipelines, and guarded agents where automation earns its keep.',
    Icon: IconAgentBuild,
    floatDelay: 420,
    floatDuration: 4400,
  },
  {
    id: 'cloud-scale',
    title: 'Cloud & scale',
    body: 'AWS and GCP with K8s and Terraform.\nElasticity without surprise bills.',
    Icon: IconCloudScale,
    floatDelay: 180,
    floatDuration: 5000,
  },
  {
    id: 'data-mining',
    title: 'Data & pipelines',
    body: 'Vector stores, logs, and metrics turned into intelligence teams can act on.',
    Icon: IconDataMining,
    floatDelay: 640,
    floatDuration: 4600,
  },
]

const STATS: StatItem[] = [
  {
    id: 'mttr',
    value: 93,
    suffix: '%',
    decimals: 0,
    description: 'MTTR reduction through automated remediation and runbooks.',
  },
  {
    id: 'deploys',
    value: 1000,
    suffix: '+',
    decimals: 0,
    description: 'Daily deploys sustained across production environments.',
  },
  {
    id: 'uptime',
    value: 99.8,
    suffix: '%',
    decimals: 1,
    description: 'Uptime for critical services I operate and maintain.',
  },
  {
    id: 'detection',
    value: 40,
    suffix: '%',
    decimals: 0,
    description: 'Improvement in incident detection via observability and alerting.',
  },
]

type AnimeHandle = { pause: () => void; cancel?: () => void }

function SectionAtmosphere() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 28% at 50% 0%, rgba(255,255,255,0.05) 0%, transparent 58%)',
        }}
      />
      <NoiseOverlay opacity={0.035} />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 85% 70% at 50% 45%, transparent 42%, rgba(0,0,0,0.5) 100%)',
        }}
      />
    </>
  )
}

function StatBrackets() {
  return (
    <svg
      className="stat-brackets pointer-events-none absolute right-5 top-5 h-8 w-8 text-white/70"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path className="stat-bracket-path" d="M14 4 H28 V18" stroke="currentColor" strokeWidth="1.2" />
      <path className="stat-bracket-path" d="M18 4 H28 V10" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
    </svg>
  )
}

export function ServicesAndStatsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const statsBlockRef = useRef<HTMLDivElement>(null)
  const valueRefs = useRef<(HTMLSpanElement | null)[]>([])
  const reduce = useReducedMotion()

  // Services animations
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cards = section.querySelectorAll<HTMLElement>('.service-card')
    const icons = section.querySelectorAll<HTMLElement>('.service-icon')
    const paths = section.querySelectorAll<SVGGeometryElement>('.service-icon-path')
    const anims: AnimeHandle[] = []

    if (reduce) {
      cards.forEach((c) => {
        c.style.opacity = '1'
        c.style.transform = 'none'
      })
      paths.forEach((p) => {
        p.style.strokeDasharray = 'none'
        p.style.strokeDashoffset = '0'
      })
      return
    }

    cards.forEach((c) => {
      c.style.opacity = '0'
      c.style.transform = 'translateY(40px)'
    })
    paths.forEach((p) => {
      const len = typeof p.getTotalLength === 'function' ? p.getTotalLength() : 240
      p.style.strokeDasharray = `${len}`
      p.style.strokeDashoffset = `${len}`
    })

    let started = false
    const start = () => {
      if (started) return
      started = true

      anims.push(
        animate(cards, {
          opacity: [0, 1],
          translateY: [40, 0],
          duration: 900,
          delay: stagger(120),
          ease: 'outExpo',
        })
      )

      cards.forEach((card, cardIndex) => {
        const cardPaths = card.querySelectorAll<SVGGeometryElement>('.service-icon-path')
        if (!cardPaths.length) return
        anims.push(
          animate(cardPaths, {
            strokeDashoffset: 0,
            duration: 1400,
            delay: stagger(55, { start: 180 + cardIndex * 140 }),
            ease: 'inOutSine',
          })
        )
      })

      icons.forEach((icon) => {
        anims.push(
          animate(icon, {
            translateY: [12, 0],
            opacity: [0.6, 1],
            duration: 900,
            ease: 'outExpo',
          }),
        )
      })
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          start()
          io.disconnect()
        }
      },
      { threshold: 0.18 }
    )
    io.observe(section)

    return () => {
      io.disconnect()
      anims.forEach((a) => {
        a.pause()
        a.cancel?.()
      })
    }
  }, [reduce])

  // Stats animations
  useEffect(() => {
    const block = statsBlockRef.current
    if (!block) return

    const introBits = block.querySelectorAll<HTMLElement>('.stats-intro-item')
    const statCards = block.querySelectorAll<HTMLElement>('.stat-card')
    const brackets = block.querySelectorAll<SVGGeometryElement>('.stat-bracket-path')
    const anims: AnimeHandle[] = []

    if (reduce) {
      introBits.forEach((el) => {
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
      statCards.forEach((el) => {
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
      STATS.forEach((s, i) => {
        const el = valueRefs.current[i]
        if (el) el.textContent = `${s.value}${s.suffix}`
      })
      brackets.forEach((p) => {
        p.style.strokeDasharray = 'none'
        p.style.strokeDashoffset = '0'
        p.style.opacity = '1'
      })
      return
    }

    introBits.forEach((el) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(28px)'
    })
    statCards.forEach((el) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(32px)'
    })
    brackets.forEach((p) => {
      const len = typeof p.getTotalLength === 'function' ? p.getTotalLength() : 40
      p.style.strokeDasharray = `${len}`
      p.style.strokeDashoffset = `${len}`
      p.style.opacity = '0'
    })
    STATS.forEach((_, i) => {
      const el = valueRefs.current[i]
      if (el) el.textContent = `0`
    })

    let started = false
    const start = () => {
      if (started) return
      started = true

      anims.push(
        animate(introBits, {
          opacity: [0, 1],
          translateY: [28, 0],
          duration: 900,
          delay: stagger(110),
          ease: 'outExpo',
        })
      )

      anims.push(
        animate(statCards, {
          opacity: [0, 1],
          translateY: [32, 0],
          duration: 900,
          delay: stagger(100, { start: 220 }),
          ease: 'outExpo',
        })
      )

      anims.push(
        animate(brackets, {
          strokeDashoffset: 0,
          opacity: [0, 1],
          duration: 900,
          delay: stagger(80, { start: 380 }),
          ease: 'inOutSine',
        })
      )

      STATS.forEach((stat, i) => {
        const proxy = { v: 0 }
        anims.push(
          animate(proxy, {
            v: stat.value,
            duration: 1400,
            delay: 320 + i * 120,
            ease: 'outExpo',
            onUpdate: () => {
              const el = valueRefs.current[i]
              if (el) el.textContent = `${proxy.v.toFixed(stat.decimals)}${stat.suffix}`
            },
            onComplete: () => {
              const el = valueRefs.current[i]
              if (el) el.textContent = `${stat.value}${stat.suffix}`
            },
          })
        )
      })
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          start()
          io.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    io.observe(block)

    return () => {
      io.disconnect()
      anims.forEach((a) => {
        a.pause()
        a.cancel?.()
      })
    }
  }, [reduce])

  return (
    <section
      ref={sectionRef}
      id="services-grid"
      className="relative w-full overflow-hidden cv-auto contain-section"
      style={{ background: '#050505' }}
      aria-label="Services and statistics"
    >
      <SectionAtmosphere />

      <div className="relative z-10 border-y border-white/[0.08]">
        {/* Shared 4-col rail, continuous vertical lines through services + stats */}
        <div className="relative mx-auto max-w-[1400px]">
          <div className="pointer-events-none absolute inset-y-0 left-1/4 z-[2] hidden w-px bg-white/[0.1] lg:block" aria-hidden="true" />

          {/*  Services row  */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {CARDS.map((card, i) => {
              const Icon = card.Icon
              return (
                <article
                  key={card.id}
                  className={`service-card group relative flex min-h-[520px] flex-col justify-between px-7 py-10 transition-[background-color] duration-500 ease-out md:min-h-[560px] md:px-8 md:py-12 lg:min-h-[600px] ${
                    i < CARDS.length - 1 ? 'border-b border-white/[0.08] lg:border-b-0' : ''
                  } ${i % 2 === 0 && i < CARDS.length - 1 ? 'md:border-r md:border-white/[0.08] lg:border-r-0' : ''} ${
                    i < 2 ? 'md:border-b md:border-white/[0.08] lg:border-b-0' : ''
                  } hover:bg-white/[0.025]`}
                >
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[55%] opacity-[0.35] transition-opacity duration-500 group-hover:opacity-[0.5]"
                    aria-hidden="true"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(255,255,255,0.16) 0.65px, transparent 0.65px)',
                      backgroundSize: '14px 14px',
                      maskImage: 'linear-gradient(to bottom, black 20%, transparent 90%)',
                      WebkitMaskImage: 'linear-gradient(to bottom, black 20%, transparent 90%)',
                    }}
                  />
                  <div
                    className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />

                  <div className="relative z-[1] mx-auto mt-6 flex h-[180px] w-[180px] items-center justify-center sm:h-[200px] sm:w-[200px] md:mt-10">
                    <div className="service-icon-wrap h-full w-full transition-transform duration-500 ease-out group-hover:-translate-y-2">
                      <Icon />
                    </div>
                  </div>

                  <div className="relative z-[1] mt-auto pb-2 pt-10">
                    <h3 className="service-title mb-4 font-mono text-[0.95rem] font-medium tracking-[0.08em] text-white/90 uppercase transition-colors duration-400 group-hover:text-white md:text-[1rem]">
                      {card.title}
                    </h3>
                    <p className="max-w-[34ch] whitespace-pre-line text-[0.88rem] leading-relaxed text-white/45 transition-colors duration-400 group-hover:text-white/55 md:text-[0.92rem]">
                      {card.body}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>

          {/*  Statistics block (continuous)  */}
          <div ref={statsBlockRef} className="border-t border-white/[0.08]">
            {/* Intro, column 2 aligned */}
            <div className="grid min-h-[420px] grid-cols-1 items-stretch md:min-h-[480px] md:grid-cols-2 lg:min-h-[520px] lg:grid-cols-4">
              <div className="relative hidden min-h-[280px] overflow-hidden border-b border-white/[0.08] lg:block lg:border-b-0 lg:border-r lg:border-white/[0.08]">
                <img
                  src="/image-2.png"
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to right, transparent 55%, rgba(5,5,5,0.35) 100%)',
                  }}
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col justify-center px-7 py-16 md:col-span-1 md:px-10 lg:col-span-1 lg:col-start-2 lg:px-8 lg:py-20">
                <div className="stats-intro-item mb-6 flex items-center gap-3">
                  <span className="font-mono text-[11px] tracking-[0.35em] text-white/55" aria-hidden="true">
                    ////
                  </span>
                  <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-white/70 uppercase">
                    Statistics
                  </span>
                </div>

                <h2 className="stats-intro-item max-w-[520px] text-[1.55rem] font-medium leading-[1.25] tracking-[-0.03em] text-white sm:text-2xl md:text-3xl lg:text-[1.85rem] xl:text-4xl">
                  Quantifiable impact across the systems I run. I measure success in recovery time, deploy velocity, and steady uptime.
                </h2>

                <div className="stats-intro-item mt-9">
                  <a
                    href="#case-studies"
                    className="stats-report-btn group inline-flex items-stretch overflow-hidden border border-white bg-white text-black transition-colors duration-300 hover:bg-neutral-100"
                  >
                    <span className="flex w-10 items-center justify-center bg-black text-white transition-colors duration-300 group-hover:bg-neutral-900">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M2.5 6H9.5M9.5 6L6.5 3M9.5 6L6.5 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="px-5 py-2.5 font-mono text-[12px] font-medium tracking-[0.14em] uppercase">
                      View Report
                    </span>
                  </a>
                </div>
              </div>

              <div className="stats-intro-item flex items-center justify-center px-7 pb-12 md:col-span-1 md:px-8 md:pb-0 lg:col-span-2">
                <div className="relative aspect-[4/3] w-[80%] min-w-[160px] max-w-[340px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#2a2a2a]">
                  <div
                    className="absolute inset-0 [filter:grayscale(1)_contrast(1.02)_brightness(1.02)]"
                    aria-hidden
                  >
                    <RiveAnimation
                      src="/rive/vehicles.riv"
                      stateMachines="bumpy"
                      fit="cover"
                      className="h-full w-full"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(42,42,42,0.35)_100%)]" />
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div className="border-t border-white/[0.08]">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {STATS.map((stat, i) => (
                  <article
                    key={stat.id}
                    className={`stat-card group relative min-h-[240px] px-7 py-10 transition-colors duration-500 hover:bg-white/[0.02] md:min-h-[280px] md:px-8 md:py-12 ${
                      i < STATS.length - 1 ? 'border-b border-white/[0.08] lg:border-b-0' : ''
                    } ${i % 2 === 0 && i < STATS.length - 1 ? 'sm:border-r sm:border-white/[0.08] lg:border-r-0' : ''} ${
                      i < 2 ? 'sm:border-b sm:border-white/[0.08] lg:border-b-0' : ''
                    }`}
                  >
                    <StatBrackets />

                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[40%] opacity-[0.22]"
                      aria-hidden="true"
                      style={{
                        backgroundImage:
                          'radial-gradient(rgba(255,255,255,0.14) 0.6px, transparent 0.6px)',
                        backgroundSize: '14px 14px',
                        maskImage: 'linear-gradient(to bottom, black, transparent)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
                      }}
                    />

                    <p className="relative z-[1] font-light tracking-[-0.04em] text-white">
                      <span
                        ref={(el) => {
                          valueRefs.current[i] = el
                        }}
                        className="stat-value block text-[3.75rem] leading-none md:text-6xl lg:text-7xl"
                      >
                        0
                      </span>
                    </p>
                    <p className="relative z-[1] mt-8 max-w-[260px] font-mono text-[11px] leading-relaxed tracking-[0.04em] text-white/55 md:text-[12px]">
                      {stat.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** @deprecated Prefer ServicesAndStatsSection, kept for import compatibility */
export function ServicesGridSection() {
  return <ServicesAndStatsSection />
}
