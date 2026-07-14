'use client'
import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'
import { useReducedMotion } from 'motion/react'
import { NoiseOverlay } from './NoiseOverlay'

type AnimeHandle = { pause: () => void; cancel?: () => void }

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Work', href: '#case-studies' },
  { label: 'Experience', href: '#services-grid' },
  { label: 'Stack', href: '#neural-engines' },
  { label: 'Writing', href: '#articles' },
  { label: 'Contact', href: '#final-cta' },
]

const ABOUT_LINKS = [
  { label: 'Approach', href: '#approach' },
  { label: 'Outcomes', href: '#stats' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Testimonials', href: '#testimonials' },
]

const CONNECT_LINKS = [
  { label: 'Email Me', href: 'mailto:mayankmaurya013@gmail.com' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mayank-maurya-b52710152',
  },
  { label: 'GitHub', href: 'https://github.com/Mayank-013' },
  { label: 'Los Angeles, CA', href: '#final-cta' },
]

const SOCIALS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mayank-maurya-b52710152',
    icon: (
      <>
        <rect x="3.5" y="5.5" width="9" height="7.5" rx="0.6" stroke="currentColor" strokeWidth="1.2" />
        <path d="M5.5 8.2 V11.5 M5.5 6.4 V6.55" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M7.8 11.5 V8.6 C7.8 7.7 8.7 7.5 9.2 7.5 C9.7 7.5 10.5 7.8 10.5 8.8 V11.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </>
    ),
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Mayank-013',
    icon: (
      <path
        d="M8 1.6 C4.5 1.6 1.6 4.5 1.6 8 C1.6 10.8 3.4 13.2 5.9 14 C6.2 14.1 6.3 13.9 6.3 13.7 V12.5 C4.5 12.9 4.1 11.7 4.1 11.7 C3.8 11 3.4 10.8 3.4 10.8 C2.9 10.4 3.4 10.4 3.4 10.4 C4 10.4 4.3 11 4.3 11 C4.8 11.9 5.7 11.6 6.1 11.5 C6.2 11.1 6.4 10.8 6.6 10.7 C5.2 10.5 3.7 9.9 3.7 7.5 C3.7 6.8 4 6.2 4.4 5.8 C4.3 5.6 4.1 5 4.5 4.1 C4.5 4.1 5 4 6.3 4.8 C6.8 4.7 7.4 4.6 8 4.6 C8.6 4.6 9.2 4.7 9.7 4.8 C11 4 11.5 4.1 11.5 4.1 C11.9 5 11.7 5.6 11.6 5.8 C12 6.2 12.3 6.8 12.3 7.5 C12.3 9.9 10.8 10.5 9.4 10.7 C9.7 10.9 10 11.4 10 12.2 V13.7 C10 13.9 10.1 14.1 10.4 14 C12.9 13.2 14.4 10.8 14.4 8 C14.4 4.5 11.5 1.6 8 1.6 Z"
        fill="currentColor"
      />
    ),
  },
  {
    label: 'Email',
    href: 'mailto:mayankmaurya013@gmail.com',
    icon: (
      <>
        <rect x="2.5" y="4.5" width="11" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.2" />
        <path d="M3.2 5.2 L8 8.6 L12.8 5.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
]

function LightningBolt({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 96" fill="none" aria-hidden="true">
      <path
        d="M38.5 2 L12 52 H30.5 L22 94 L54 40 H34.5 L38.5 2 Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const columnsRef = useRef<HTMLDivElement>(null)
  const socialsRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const columns = columnsRef.current?.querySelectorAll<HTMLElement>('.footer-col') ?? []
    const socials = socialsRef.current?.querySelectorAll<HTMLElement>('.footer-social') ?? []
    const anims: AnimeHandle[] = []

    const show = (el: HTMLElement | null) => {
      if (!el) return
      el.style.opacity = '1'
      el.style.transform = 'none'
    }

    if (reduce) {
      columns.forEach(show)
      socials.forEach(show)
      return
    }

    columns.forEach((el) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(28px)'
    })
    socials.forEach((el) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(10px)'
    })

    let started = false
    const start = () => {
      if (started) return
      started = true

      if (columns.length) {
        anims.push(
          animate(columns, {
            opacity: [0, 1],
            translateY: [28, 0],
            delay: stagger(85, { start: 80 }),
            duration: 820,
            ease: 'outExpo',
          }),
        )
      }
      if (socials.length) {
        anims.push(
          animate(socials, {
            opacity: [0, 1],
            translateY: [10, 0],
            delay: stagger(50, { start: 320 }),
            duration: 550,
            ease: 'outQuad',
          }),
        )
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          start()
          io.disconnect()
        }
      },
      { threshold: 0.1 },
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

  return (
    <footer
      ref={sectionRef}
      id="footer"
      className="relative isolate w-full overflow-hidden text-white"
      style={{ background: '#050505' }}
      aria-label="Site footer"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[38%]"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 85% 70% at 50% -10%, rgba(255,255,255,0.09) 0%, transparent 62%)',
        }}
      />
      <NoiseOverlay opacity={0.05} />

      <div className="pointer-events-none absolute inset-0 z-[1] hidden md:block" aria-hidden="true">
        <div className="absolute inset-y-0 left-[12.5%] w-px bg-white/[0.07]" />
        <div className="absolute inset-y-0 left-1/4 w-px bg-white/[0.09]" />
        <div className="absolute inset-y-0 left-2/4 w-px bg-white/[0.09]" />
        <div className="absolute inset-y-0 left-3/4 w-px bg-white/[0.09]" />
        <div className="absolute inset-y-0 left-[87.5%] w-px bg-white/[0.07]" />
      </div>

      <div className="relative z-10 flex min-h-[680px] flex-col">
        <div
          ref={columnsRef}
          className="relative mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 border-b border-white/[0.09] sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="footer-col flex min-h-[260px] items-center justify-center border-b border-white/[0.09] px-8 py-14 sm:border-r lg:min-h-[340px] lg:border-b-0">
            <LightningBolt className="h-[140px] w-auto text-white md:h-[170px] lg:h-[190px]" />
          </div>

          <div className="footer-col border-b border-white/[0.09] px-8 py-12 sm:border-r lg:border-b-0 lg:py-14">
            <p className="mb-6 text-[11px] font-medium tracking-[0.18em] text-white/40 uppercase">
              Navigate
            </p>
            <ul className="space-y-3.5">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[15px] text-white/85 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col border-b border-white/[0.09] px-8 py-12 sm:border-r lg:border-b-0 lg:py-14">
            <p className="mb-6 text-[11px] font-medium tracking-[0.18em] text-white/40 uppercase">
              About
            </p>
            <ul className="space-y-3.5">
              {ABOUT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[15px] text-white/85 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col px-8 py-12 lg:py-14">
            <p className="mb-6 text-[11px] font-medium tracking-[0.18em] text-white/40 uppercase">
              Connect
            </p>
            <ul className="mb-8 space-y-3.5">
              {CONNECT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.href.startsWith('http')
                      ? { target: '_blank', rel: 'noreferrer' }
                      : {})}
                    className="text-[15px] text-white/85 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div ref={socialsRef} className="flex flex-wrap gap-2.5">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  {...(social.href.startsWith('http')
                    ? { target: '_blank', rel: 'noreferrer' }
                    : {})}
                  aria-label={social.label}
                  className="footer-social flex h-9 w-9 items-center justify-center rounded-[4px] border border-white/20 text-white/70 transition-colors hover:border-white/45 hover:text-white"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Giant wordmark, always present, no entrance animation */}
        <div className="relative mt-auto h-[clamp(14rem,38vw,30rem)] overflow-hidden">
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] w-screen translate-y-[6%]"
            style={{ marginLeft: 'calc(50% - 50vw)' }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1000 220"
              className="block h-[clamp(14rem,38vw,30rem)] w-full"
              preserveAspectRatio="none"
            >
              <text
                x="0"
                y="195"
                textLength="1000"
                lengthAdjust="spacingAndGlyphs"
                fill="rgba(255,255,255,0.95)"
                style={{
                  fontFamily: 'Outfit, system-ui, sans-serif',
                  fontSize: '210px',
                  fontWeight: 800,
                }}
              >
                mayank
              </text>
            </svg>
          </div>
        </div>
      </div>
    </footer>
  )
}
