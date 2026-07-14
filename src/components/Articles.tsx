'use client'
import { ArrowUpRight } from '@phosphor-icons/react'
import { useGsapReveal } from '../hooks/useGsapReveal'
import { ButtonLink } from './ui/Button'

const ARTICLES = [
  {
    title: "Women's Role in Software Engineering",
    date: '2025',
    read: 'SEET · Springer CCIS',
    excerpt:
      'Co-authored research presented at SEET 2025 on how women contribute to and shape software engineering practice, published in the Springer CCIS proceedings.',
    image: '/articles/seet-women-se.jpg',
    alt: 'Engineer collaborating at a workstation, representing inclusive software engineering research',
    featured: true,
  },
  {
    title: 'Unknown Unknowns in Language Models',
    date: '2026',
    read: 'M.S. thesis',
    excerpt:
      'Where LLMs fail to surface uncertainty, and what guardrails keep that risk out of production.',
    image: '/articles/llm-uncertainty.jpg',
    alt: 'Code on a laptop screen representing LLM uncertainty and guardrail research',
    featured: false,
  },
  {
    title: 'GuardedSRE: Policy-Gated Incident Copilots',
    date: '2026',
    read: 'Project note',
    excerpt:
      'Observe, plan, gate with OPA, act, verify, a fail-closed loop for on-call Kubernetes automation.',
    image: '/articles/guarded-sre.jpg',
    alt: 'Server infrastructure aisle representing policy-gated Kubernetes operations',
    featured: false,
  },
]

export function Articles() {
  const ref = useGsapReveal<HTMLDivElement>({
    childSelector: '.article-card',
    stagger: 0.06,
    duration: 0.45,
    y: 16,
    start: 'top bottom',
  })

  return (
    <section id="articles" className="section-pad relative">
      <div className="container-armory">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-[48ch]">
            <p className="label-caps mb-4">Writing</p>
            <h2 className="display-lg text-white mb-3">
              Research and project notes
            </h2>
            <p className="text-zinc-400 leading-relaxed">
              Published work, thesis research, and technical write-ups from DevOps and AI infrastructure projects.
            </p>
          </div>
          <ButtonLink href="mailto:mayankmaurya013@gmail.com" variant="secondary" size="md">
            Request copies
            <ArrowUpRight size={14} weight="bold" />
          </ButtonLink>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-4">
          {ARTICLES.filter((a) => a.featured).map((a) => (
            <article
              key={a.title}
              className="article-card opacity-0 group rounded-3xl overflow-hidden border border-white/8 bg-[#0c0c0e]"
            >
              <div className="h-[240px] md:h-[300px] overflow-hidden">
                <img
                  src={a.image}
                  alt={a.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  loading="eager"
                  decoding="async"
                  fetchPriority="low"
                />
              </div>
              <div className="p-6 md:p-8">
                <p className="text-[11px] font-mono text-zinc-500 mb-3">
                  {a.date} · {a.read}
                </p>
                <h3 className="text-xl md:text-2xl font-semibold text-white tracking-tight mb-3 leading-snug">
                  {a.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed">{a.excerpt}</p>
              </div>
            </article>
          ))}

          <div className="flex flex-col gap-4">
            {ARTICLES.filter((a) => !a.featured).map((a) => (
              <article
                key={a.title}
                className="article-card opacity-0 group flex gap-4 rounded-3xl overflow-hidden border border-white/8 bg-[#0c0c0e] p-3"
              >
                <div className="w-[110px] h-[110px] shrink-0 rounded-2xl overflow-hidden">
                  <img
                    src={a.image}
                    alt={a.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="eager"
                    decoding="async"
                    fetchPriority="low"
                  />
                </div>
                <div className="py-2 pr-2">
                  <p className="text-[10px] font-mono text-zinc-500 mb-2">
                    {a.date} · {a.read}
                  </p>
                  <h3 className="text-[15px] font-semibold text-white leading-snug mb-1.5">
                    {a.title}
                  </h3>
                  <p className="text-[12px] text-zinc-500 line-clamp-2">{a.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
