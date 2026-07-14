'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { animate, stagger } from 'animejs'
import { useReducedMotion } from 'motion/react'
import { NoiseOverlay } from './NoiseOverlay'

type AnimeHandle = { pause: () => void; cancel?: () => void }

const QUICK_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Work', href: '#case-studies' },
  { label: 'Experience', href: '#services-grid' },
  { label: 'Stack', href: '#neural-engines' },
  { label: 'Writing', href: '#articles' },
  { label: 'Contact', href: '#final-cta' },
]

const OTHER_LINKS = [
  { label: 'Email Me', href: 'mailto:mayankmaurya013@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mayank-maurya-b52710152' },
  { label: 'GitHub', href: 'https://github.com/Mayank-013' },
]

const ADDRESS = 'LOS ANGELES, CA · OPEN TO RELOCATION'
const BRAND_YEAR = 'Mayank · 2026'
const HEADLINE =
  'AI-minded DevOps and platform engineering for reliable, observable systems.'
const VISUAL_DATE = 'Jul 13, 2026'
const VISUAL_IMG = '/hero-bg.jpg'

export function MinimalMenu() {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [iconCross, setIconCross] = useState(false)
  const [projectOpen, setProjectOpen] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const animsRef = useRef<AnimeHandle[]>([])
  const reduce = useReducedMotion()

  useEffect(() => {
    const sync = () => setProjectOpen(document.body.dataset.projectOpen === '1')
    sync()
    window.addEventListener('project-overlay-change', sync)
    return () => window.removeEventListener('project-overlay-change', sync)
  }, [])

  const killAnims = useCallback(() => {
    animsRef.current.forEach((a) => {
      a.pause()
      a.cancel?.()
    })
    animsRef.current = []
  }, [])

  const closeMenu = useCallback(() => {
    setIconCross(false)

    const overlay = overlayRef.current
    if (!overlay || !mounted) {
      setOpen(false)
      setMounted(false)
      return
    }

    if (reduce) {
      setOpen(false)
      setMounted(false)
      return
    }

    killAnims()

    const content = overlay.querySelectorAll<HTMLElement>('.menu-content')
    const panels = overlay.querySelectorAll<HTMLElement>('.menu-panel')

    animsRef.current.push(
      animate(content, {
        opacity: 0,
        translateY: -8,
        duration: 220,
        ease: 'outQuad',
      })
    )

    animsRef.current.push(
      animate(panels, {
        translateY: '-110%',
        opacity: [1, 0],
        duration: 700,
        delay: stagger(90, { start: 120 }),
        ease: 'inExpo',
        onComplete: () => {
          setOpen(false)
          setMounted(false)
        },
      })
    )
  }, [killAnims, mounted, reduce])

  const openMenu = useCallback(() => {
    setIconCross(true)
    setMounted(true)
    setOpen(true)
  }, [])

  // Body scroll lock
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  // Escape to close
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, closeMenu])

  // Opening animation when mounted
  useEffect(() => {
    if (!mounted || !open) return
    const overlay = overlayRef.current
    if (!overlay) return

    const panels = overlay.querySelectorAll<HTMLElement>('.menu-panel')
    const content = overlay.querySelectorAll<HTMLElement>('.menu-content')
    const links = overlay.querySelectorAll<HTMLElement>('.menu-link')

    killAnims()

    if (reduce) {
      panels.forEach((p) => {
        p.style.transform = 'none'
        p.style.opacity = '1'
      })
      content.forEach((c) => {
        c.style.opacity = '1'
        c.style.transform = 'none'
      })
      return
    }

    panels.forEach((p) => {
      p.style.transform = 'translateY(-110%)'
      p.style.opacity = '0'
    })
    content.forEach((c) => {
      c.style.opacity = '0'
      c.style.transform = 'translateY(20px)'
    })

    animsRef.current.push(
      animate(panels, {
        translateY: ['-110%', '0%'],
        opacity: [0, 1],
        duration: 1050,
        delay: stagger(140),
        ease: 'outExpo',
      })
    )

    animsRef.current.push(
      animate(content, {
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 800,
        delay: stagger(40, { start: 520 }),
        ease: 'outExpo',
      })
    )

    if (links.length) {
      animsRef.current.push(
        animate(links, {
          opacity: [0, 1],
          translateY: [16, 0],
          duration: 700,
          delay: stagger(35, { start: 680 }),
          ease: 'outExpo',
        })
      )
    }

    return () => killAnims()
  }, [mounted, open, reduce, killAnims])

  return (
    <>
      {/* Double-dash → cross trigger */}
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        className={`fixed top-5 right-5 z-[120] h-8 w-10 sm:top-6 sm:right-7 ${
          projectOpen ? 'pointer-events-none opacity-0' : ''
        }`}
        onClick={() => (open ? closeMenu() : openMenu())}
        tabIndex={projectOpen ? -1 : undefined}
      >
        <span
          className={`absolute top-1/2 left-1/2 block h-[1.5px] w-6 origin-center -translate-x-1/2 ${
            reduce ? 'transition-none' : 'transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
          } ${
            iconCross
              ? 'translate-y-0 rotate-45 bg-[#2a2a2a]'
              : '-translate-y-[4px] rotate-0 bg-white opacity-90'
          }`}
        />
        <span
          className={`absolute top-1/2 left-1/2 block h-[1.5px] w-6 origin-center -translate-x-1/2 ${
            reduce ? 'transition-none' : 'transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
          } ${
            iconCross
              ? 'translate-y-0 -rotate-45 bg-[#2a2a2a]'
              : 'translate-y-[4px] rotate-0 bg-white opacity-90'
          }`}
        />
      </button>

      {mounted && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[110] overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="grid h-full w-full grid-cols-1 grid-rows-[minmax(280px,1fr)_auto_minmax(220px,0.7fr)] lg:grid-cols-2 lg:grid-rows-2">
            {/* Left dark panel, spans both rows on desktop */}
            <div
              className="menu-panel relative order-1 flex flex-col justify-between overflow-hidden bg-[#0a0a0a] px-7 py-8 sm:px-10 sm:py-10 lg:order-none lg:row-span-2 lg:px-12 lg:py-12"
              style={{ willChange: 'transform' }}
            >
              <NoiseOverlay opacity={0.04} />

              <div className="menu-content relative z-[1] flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center bg-white text-[11px] font-bold text-black">
                  M
                </span>
                <div>
                  <p className="text-[15px] font-semibold tracking-tight text-white">mayank</p>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase">
                    {BRAND_YEAR}
                  </p>
                </div>
              </div>

              <h2 className="menu-content relative z-[1] max-w-[16ch] py-12 text-[2rem] font-medium leading-[1.12] tracking-[-0.035em] text-white sm:max-w-[18ch] sm:text-[2.6rem] lg:py-0 lg:text-[3.1rem] xl:text-[3.5rem]">
                {HEADLINE}
              </h2>

              <p className="menu-content relative z-[1] max-w-[36ch] font-mono text-[10px] leading-relaxed tracking-[0.14em] text-white/50 uppercase sm:text-[11px]">
                {ADDRESS}
              </p>
            </div>

            {/* Right top, links */}
            <div
              className="menu-panel relative order-2 overflow-hidden bg-[#f2f2f2] px-7 py-8 text-black sm:px-10 lg:order-none lg:px-12 lg:py-10"
              style={{ willChange: 'transform' }}
            >
              <div className="menu-content grid grid-cols-1 gap-10 pt-2 sm:grid-cols-2 sm:gap-8 lg:pt-4">
                <div>
                  <p className="mb-5 font-mono text-[10px] tracking-[0.22em] text-black/40 uppercase">
                    Quick Links
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {QUICK_LINKS.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="menu-link group inline-flex items-center gap-2 text-[1.05rem] font-medium tracking-tight text-black transition-opacity hover:opacity-55 sm:text-[1.15rem]"
                          onClick={closeMenu}
                        >
                          {link.label}
                          <span className="text-[0.85em] opacity-50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            ↗
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="mb-5 font-mono text-[10px] tracking-[0.22em] text-black/40 uppercase">
                    Other Links
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {OTHER_LINKS.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="menu-link group inline-flex items-center gap-2 text-[1.05rem] font-medium tracking-tight text-black transition-opacity hover:opacity-55 sm:text-[1.15rem]"
                          onClick={closeMenu}
                        >
                          {link.label}
                          <span className="text-[0.85em] opacity-50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            ↗
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right bottom, visual */}
            <div
              className="menu-panel relative order-3 min-h-[220px] overflow-hidden bg-[#111] lg:order-none"
              style={{ willChange: 'transform' }}
            >
              <img
                src={VISUAL_IMG}
                alt=""
                className="absolute inset-0 h-full w-full object-cover grayscale contrast-125"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 45%, rgba(0,0,0,0.35) 100%)',
                }}
                aria-hidden="true"
              />
              {/* Geometric fallback accents */}
              <div
                className="pointer-events-none absolute inset-0 opacity-40 mix-blend-overlay"
                aria-hidden="true"
                style={{
                  backgroundImage:
                    'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.08) 40%, rgba(255,255,255,0.08) 42%, transparent 42%), linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px)',
                  backgroundSize: '100% 100%, 20% 100%',
                }}
              />

              <p className="menu-content absolute bottom-5 left-6 z-[1] font-mono text-[10px] tracking-[0.2em] text-white/70 uppercase sm:bottom-6 sm:left-8">
                {VISUAL_DATE}
              </p>

              <div className="menu-content absolute right-5 bottom-5 z-[1] flex gap-2 sm:right-7 sm:bottom-6">
                <a
                  href="mailto:mayankmaurya013@gmail.com"
                  onClick={closeMenu}
                  className="flex h-8 w-8 items-center justify-center border border-white/25 font-mono text-[9px] tracking-wider text-white/70 uppercase transition-colors hover:border-white/50 hover:text-white"
                  aria-label="Email"
                >
                  @
                </a>
                <a
                  href="https://www.linkedin.com/in/mayank-maurya-b52710152"
                  onClick={closeMenu}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-8 w-8 items-center justify-center border border-white/25 font-mono text-[9px] tracking-wider text-white/70 uppercase transition-colors hover:border-white/50 hover:text-white"
                  aria-label="LinkedIn"
                >
                  In
                </a>
                <a
                  href="https://github.com/Mayank-013"
                  onClick={closeMenu}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-8 w-8 items-center justify-center border border-white/25 font-mono text-[9px] tracking-wider text-white/70 uppercase transition-colors hover:border-white/50 hover:text-white"
                  aria-label="GitHub"
                >
                  Gh
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
