'use client'
import { useEffect, useRef, useState } from 'react'
import { animate, stagger, utils } from 'animejs'
import { useReducedMotion } from 'motion/react'
import type { Project } from './projectData'

type AnimeHandle = { pause: () => void; cancel?: () => void }

const STAT_ICONS = ['◎', '◉', '⌁', '◇'] as const

const PROJECT_DETAILS: Record<
  string,
  {
    quote: string
    note: string
    meta: readonly (readonly [string, string])[]
  }
> = {
  'zk-rag': {
    quote:
      'I built this to prove RAG can be fast and safe. Every query hits Qdrant only after OPA approves the retrieval scope, and the whole stack stays sub-200ms at 50K+ chunks.',
    note:
      'The hardest part was fail-closed by default: embedding pipelines, chunk ACLs, and audit logs had to align so a misconfigured tenant never leaks context across namespaces.',
    meta: [
      ['STACK', 'FastAPI · Next.js · Qdrant · OPA'],
      ['TIMELINE', '2026'],
      ['PLATFORM', 'Private document QA'],
      ['REPOSITORY', 'github.com/mayankmaurya/zk-rag'],
    ],
  },
  'stereo-sr': {
    quote:
      'Stereo super-resolution is not just 2× single-eye SR. I optimized shared encoders and CUDA kernels so both eyes stay depth-consistent at 4× upscale and 48 FPS.',
    note:
      'VR motion sickness spikes when left/right parallax drifts. The model keeps disparity stable while upscaling, which mattered more than peak PSNR on a flat benchmark.',
    meta: [
      ['STACK', 'PyTorch · CUDA · OpenXR'],
      ['TIMELINE', '2026'],
      ['PLATFORM', 'VR / real-time ML'],
      ['REPOSITORY', 'github.com/mayankmaurya/stereo-sr'],
    ],
  },
  'guarded-sre': {
    quote:
      'GuardedSRE is how I want every on-call copilot to behave: observe the cluster, draft a plan, gate every kubectl through policy, act, then verify before closing the loop.',
    note:
      'The five-phase loop keeps humans in control while automating the boring path. Alerts become structured incidents with auditable, policy-approved remediations instead of ad-hoc shell commands.',
    meta: [
      ['STACK', 'Kubernetes · OPA · Python · Prometheus'],
      ['TIMELINE', '2026'],
      ['PLATFORM', 'SRE incident copilot'],
      ['REPOSITORY', 'github.com/mayankmaurya/guarded-sre'],
    ],
  },
}

type ProjectDetailOverlayProps = {
  project: Project
  onClose: () => void
}

export function ProjectDetailOverlay({ project, onClose }: ProjectDetailOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const heroBgRef = useRef<HTMLDivElement>(null)
  const closingRef = useRef(false)
  const [iconCross, setIconCross] = useState(false)
  const reduce = useReducedMotion()
  const details = PROJECT_DETAILS[project.id] ?? PROJECT_DETAILS['zk-rag']

  useEffect(() => {
    document.body.dataset.projectOpen = '1'
    window.dispatchEvent(new Event('project-overlay-change'))
    const frame = requestAnimationFrame(() => setIconCross(true))
    return () => {
      cancelAnimationFrame(frame)
      delete document.body.dataset.projectOpen
      window.dispatchEvent(new Event('project-overlay-change'))
    }
  }, [])

  useEffect(() => {
    const overlay = overlayRef.current
    if (!overlay) return

    document.body.style.overflow = 'hidden'
    const reduceMotion = !!reduce || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const anims: AnimeHandle[] = []

    const finishClose = () => {
      document.body.style.overflow = ''
      onClose()
    }

    const close = () => {
      if (closingRef.current) return
      closingRef.current = true
      setIconCross(false)

      if (reduceMotion) {
        finishClose()
        return
      }

      anims.forEach((a) => {
        a.pause()
        a.cancel?.()
      })

      anims.push(
        animate(overlay, {
          translateY: ['0%', '-100%'],
          duration: 720,
          ease: 'inExpo',
          onComplete: finishClose,
        }),
      )
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }

    window.addEventListener('keydown', onKeyDown)

    const closeButton = overlay.querySelector('[data-close-project]')
    closeButton?.addEventListener('click', close)

    if (reduceMotion) {
      utils.set(overlay, { translateY: '0%' })
      overlay.querySelectorAll<HTMLElement>('.detail-reveal').forEach((el) => {
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
      overlay.querySelectorAll<HTMLElement>('.detail-stat-value').forEach((el) => {
        const target = Number(el.dataset.value || 0)
        const prefix = el.dataset.prefix || ''
        const suffix = el.dataset.suffix || ''
        el.textContent = `${prefix}${target}${suffix}`
      })
    } else {
      utils.set(overlay, { translateY: '-100%' })
      utils.set(overlay.querySelectorAll('.detail-reveal'), {
        opacity: 0,
        translateY: 30,
      })
      if (heroBgRef.current) {
        utils.set(heroBgRef.current, { scale: 1.08 })
      }

      anims.push(
        animate(overlay, {
          translateY: ['-100%', '0%'],
          duration: 1050,
          ease: 'outExpo',
        }),
      )

      if (heroBgRef.current) {
        anims.push(
          animate(heroBgRef.current, {
            scale: [1.08, 1],
            duration: 1400,
            ease: 'outExpo',
          }),
        )
      }

      anims.push(
        animate(overlay.querySelectorAll('.detail-reveal'), {
          opacity: [0, 1],
          translateY: [30, 0],
          delay: stagger(80, { start: 520 }),
          duration: 850,
          ease: 'outExpo',
        }),
      )

      overlay.querySelectorAll<HTMLElement>('.detail-stat-value').forEach((el) => {
        const target = Number(el.dataset.value || 0)
        const prefix = el.dataset.prefix || ''
        const suffix = el.dataset.suffix || ''
        const obj = { value: 0 }
        anims.push(
          animate(obj, {
            value: target,
            duration: 1400,
            delay: 700,
            ease: 'outExpo',
            onUpdate: () => {
              el.textContent = `${prefix}${Math.round(obj.value)}${suffix}`
            },
          }),
        )
      })
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      closeButton?.removeEventListener('click', close)
      document.body.style.overflow = ''
      anims.forEach((a) => {
        a.pause()
        a.cancel?.()
      })
      utils.remove(overlay)
      utils.remove(overlay.querySelectorAll('.detail-reveal'))
      if (heroBgRef.current) utils.remove(heroBgRef.current)
    }
  }, [onClose, project, reduce])

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] overflow-y-auto bg-black text-white"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <section className="relative flex min-h-[72vh] items-center justify-center overflow-hidden border-b border-white/10">
        <div
          ref={heroBgRef}
          className="absolute inset-0 origin-center will-change-transform"
          style={{ background: project.palette }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/35" aria-hidden="true" />

        <div
          className="absolute inset-0 opacity-25"
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1.2px)',
            backgroundSize: '8px 8px',
          }}
        />

        <div className="absolute top-8 left-8 z-10 text-3xl font-black tracking-[-0.07em]">
          ↯ mayank
        </div>

        {/* Same double-dash → cross control as MinimalMenu (single instance while overlay is open) */}
        <button
          data-close-project
          type="button"
          aria-label="Close project"
          className="fixed top-5 right-5 z-[10000] h-8 w-10 sm:top-6 sm:right-7"
        >
          <span
            className={`absolute top-1/2 left-1/2 block h-[1.5px] w-6 origin-center -translate-x-1/2 ${
              reduce
                ? 'transition-none'
                : 'transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
            } ${
              iconCross
                ? 'translate-y-0 rotate-45 bg-white'
                : '-translate-y-[4px] rotate-0 bg-white opacity-90'
            }`}
          />
          <span
            className={`absolute top-1/2 left-1/2 block h-[1.5px] w-6 origin-center -translate-x-1/2 ${
              reduce
                ? 'transition-none'
                : 'transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
            } ${
              iconCross
                ? 'translate-y-0 -rotate-45 bg-white'
                : 'translate-y-[4px] rotate-0 bg-white opacity-90'
            }`}
          />
        </button>

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <div className="detail-reveal mb-8 text-3xl font-black tracking-[-0.06em]">
            {project.client}
          </div>

          <h2 className="detail-reveal text-balance text-5xl font-medium leading-[0.95] tracking-[-0.07em] sm:text-6xl md:text-8xl">
            {project.title}
          </h2>

          <p className="detail-reveal mx-auto mt-10 max-w-3xl text-base leading-8 text-white/82 sm:text-lg">
            {project.description}
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 border-b border-white/10 md:grid-cols-4">
        {project.stats.map((stat, index) => (
          <article
            key={`${project.id}-stat-${index}`}
            className="detail-reveal min-h-[280px] border-b border-white/10 p-8 md:min-h-[300px] md:border-r md:border-b-0 md:p-12 md:last:border-r-0"
          >
            <div className="mb-20 flex h-12 w-12 items-center justify-center border border-white/10 bg-white/5 text-white/80 md:mb-24">
              {STAT_ICONS[index]}
            </div>

            <div
              className="detail-stat-value text-5xl font-light tracking-[-0.07em]"
              data-value={stat.value}
              data-prefix={stat.prefix || ''}
              data-suffix={stat.suffix || ''}
            >
              {stat.prefix || ''}0{stat.suffix || ''}
            </div>

            <p className="mt-5 max-w-sm text-base leading-7 text-white/58">{stat.description}</p>
          </article>
        ))}
      </section>

      <section className="grid min-h-[520px] grid-cols-1 border-b border-white/10 md:grid-cols-[3fr_1fr]">
        <div className="detail-reveal p-8 md:p-14">
          <blockquote className="max-w-5xl text-3xl leading-tight tracking-[-0.06em] md:text-5xl lg:text-6xl">
            &ldquo;{details.quote}&rdquo;
          </blockquote>

          <div className="mt-12">
            <p className="text-lg">Mayank Maurya</p>
            <p className="mt-3 font-mono text-sm tracking-[0.18em] text-white/55 uppercase">
              Project note
            </p>
          </div>

          <p className="mt-12 max-w-4xl text-lg leading-8 text-white/70">{details.note}</p>
        </div>

        <aside className="detail-reveal border-t border-white/10 p-8 md:border-t-0 md:border-l md:p-14">
          {details.meta.map(([label, value]) => (
            <div key={label} className="mb-10 last:mb-0">
              <p className="font-mono text-sm tracking-[0.15em] text-white/35 uppercase">{label}</p>
              <p className="mt-4 text-lg text-white/80">{value}</p>
            </div>
          ))}
        </aside>
      </section>
    </div>
  )
}
