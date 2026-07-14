'use client'
import { ArrowUpRight } from '@phosphor-icons/react'
import { useGsapReveal } from '../hooks/useGsapReveal'
import { ButtonLink } from './ui/Button'

const CASES = [
  {
    year: '//2025',
    title: 'Zero-Knowledge RAG',
    body: 'Fail-closed retrieval stack with OPA policy gates, Qdrant hybrid search, and a FastAPI + Next.js control plane for private document QA.',
    image: 'https://picsum.photos/seed/zk-rag-concrete-architecture/900/700',
  },
  {
    year: '//2025',
    title: 'Stereo-Aware VR Super-Resolution',
    body: 'PyTorch/CUDA pipeline that upscales stereo VR frames while preserving depth cues for real-time immersive playback.',
    image: 'https://picsum.photos/seed/stereo-sr-minimal-interior/900/700',
  },
  {
    year: '//2026',
    title: 'Policy-Gated Incident Copilot',
    body: 'Kubernetes-native incident copilot that observes cluster state, plans remediations, and gates every action through policy before execution.',
    image: 'https://picsum.photos/seed/guarded-sre-wavy-abstract/900/700',
  },
]

export function CaseStudies() {
  const ref = useGsapReveal<HTMLDivElement>({ childSelector: '.case-card', stagger: 0.14 })

  return (
    <section id="case-studies" className="section-pad relative">
      <div className="container-armory">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-[28ch] sm:max-w-[40ch]">
            <p className="label-caps mb-5">Selected Work</p>
            <h2 className="display-lg text-white">Systems I&apos;ve shipped</h2>
            <p className="mt-4 text-zinc-400 leading-relaxed max-w-[46ch]">
              Personal projects at the intersection of DevOps and AI infrastructure, fail-closed retrieval, real-time inference, and policy-gated automation.
            </p>
          </div>
          <ButtonLink href="#approach" variant="secondary" size="md">
            More Projects
            <ArrowUpRight size={14} weight="bold" />
          </ButtonLink>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {CASES.map((c) => (
            <article
              key={c.title}
              className="case-card group relative rounded-[22px] overflow-hidden border border-white/[0.09] bg-[#0b0b0d] opacity-0 min-h-[400px] flex flex-col hover:border-white/16 transition-colors duration-300"
            >
              <div className="relative h-[220px] overflow-hidden">
                <img
                  src={c.image}
                  alt={c.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0e] via-transparent to-transparent" />
              </div>
              <div className="flex-1 p-6 flex flex-col">
                <p className="text-[11px] font-mono text-white/70 mb-2">{c.year}</p>
                <h3 className="text-[1.15rem] font-semibold text-white tracking-tight mb-3 leading-snug">
                  {c.title}
                </h3>
                <p className="text-[0.9rem] text-zinc-400 leading-relaxed flex-1">{c.body}</p>
                <div className="mt-5 flex justify-end">
                  <span className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:border-white/25 transition-all">
                    <ArrowUpRight size={14} weight="bold" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
