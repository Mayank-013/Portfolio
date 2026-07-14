'use client'
import { useGsapReveal } from '../hooks/useGsapReveal'

const ITEMS = [
  {
    label: 'Outcome',
    title: 'MTTR reduced under incident load',
    quote:
      'Structured runbooks and policy-gated kubectl automation cut mean time to recovery from hours to under 30 minutes during cluster incidents.',
  },
  {
    label: 'Outcome',
    title: 'Deploy cadence scaled without review debt',
    quote:
      'CI/CD pipelines with gated Terraform and container builds supported 1,000+ daily releases while keeping change review meaningful.',
  },
  {
    label: 'Outcome',
    title: 'Uptime held through migration and peak traffic',
    quote:
      'Zero-downtime cutovers during a full neural-pipeline migration, observability baselines caught regressions before they reached users.',
  },
  {
    label: 'Outcome',
    title: 'Inference cost trimmed at steady throughput',
    quote:
      'Autoscaling vLLM endpoints with cost-aware batching lowered per-request spend roughly 35% without sacrificing p95 latency targets.',
  },
]

export function Testimonials() {
  const ref = useGsapReveal<HTMLDivElement>({
    childSelector: '.testi-card',
    stagger: 0.06,
    duration: 0.45,
    y: 16,
    start: 'top bottom',
  })

  return (
    <section id="testimonials" className="section-pad relative">
      <div className="container-armory">
        <div className="max-w-[52ch] mb-12">
          <p className="label-caps mb-4">Outcomes</p>
          <h2 className="display-lg text-white mb-4">
            Results from production work
          </h2>
          <p className="text-zinc-400 leading-relaxed">
            Measurable impact from platform and AI infrastructure projects, no fabricated quotes, just the outcomes I aim for in every engagement.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ITEMS.map((t) => (
            <article
              key={t.title}
              className="testi-card opacity-0 glass-card rounded-3xl p-7 hover:border-white/25 transition-colors duration-300"
            >
              <p className="text-[12px] font-mono tracking-wider uppercase text-zinc-500 mb-5">
                {t.label}
              </p>
              <h3 className="text-lg font-semibold text-white mb-3 tracking-tight">{t.title}</h3>
              <p className="text-[0.92rem] text-zinc-400 leading-relaxed">{t.quote}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
