'use client'
import { RiveAnimation } from './RiveAnimation'

const PARAGRAPH =
  'I build on AWS, GCP, and Kubernetes, wiring CI/CD to cloud primitives and vLLM serving so models ship as reliably as the pipelines around them.'

const SUPPORT =
  'From hardened deploy paths to inference at scale, my stack favors reproducibility, observability, and guardrails over hand-wavy integrations.'

export function NeuralEnginesSection() {
  return (
    <section
      id="neural-engines"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden cv-auto contain-section"
      style={{ background: '#050505' }}
      aria-label="Stack and platforms"
    >
      {/* Interactive Rive background, drag to reveal (marketplace: drag-to-see) */}
      <div className="absolute inset-0 z-0">
        <RiveAnimation
          src="/rive/drag-to-see.riv"
          stateMachines="State Machine 1"
          fit="cover"
          className="h-full w-full"
        />
      </div>

      {/* Soft readability veil over the left copy area only */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(90deg, rgba(5,5,5,0.82) 0%, rgba(5,5,5,0.55) 38%, rgba(5,5,5,0.15) 68%, transparent 100%)',
        }}
      />

      {/* Fade the top edge so the hero→section join isn’t a hard line */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-16 sm:h-20"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(180deg, #050505 0%, rgba(5,5,5,0.55) 40%, transparent 100%)',
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.2]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '12.5% 100%',
        }}
      />

      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-6 py-16 md:px-10 lg:px-14 lg:py-20">
        <div className="max-w-xl lg:max-w-[34rem]">
          <p className="text-[1.85rem] font-semibold leading-[1.02] tracking-[-0.05em] text-balance text-white sm:text-4xl md:text-5xl lg:text-[2.85rem] xl:text-[3.25rem]">
            {PARAGRAPH}
          </p>

          <p className="mt-10 max-w-[42ch] text-[0.95rem] leading-relaxed text-white/70 md:mt-12 md:text-base">
            {SUPPORT}
          </p>

          <p className="mt-8 font-mono text-[10px] tracking-[0.22em] text-white/40 uppercase">
            Drag across the dark to reveal
          </p>
        </div>
      </div>
    </section>
  )
}
