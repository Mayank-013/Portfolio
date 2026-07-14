'use client'
import { ShieldCheck, Robot, CloudArrowUp, Database } from '@phosphor-icons/react'
import { useGsapReveal } from '../hooks/useGsapReveal'

const SERVICES = [
  {
    icon: ShieldCheck,
    title: 'Secure by default',
    body: 'IAM, TLS, policy gates, and secrets management baked into every layer I ship.',
    glow: 'rgba(255,255,255,0.08)',
  },
  {
    icon: Robot,
    title: 'AI in the loop',
    body: 'LLM tools in CI, RAG pipelines, and guarded agents where automation earns its keep.',
    glow: 'rgba(255,255,255,0.08)',
  },
  {
    icon: CloudArrowUp,
    title: 'Cloud & scale',
    body: 'AWS and GCP with K8s and Terraform.\nElasticity without surprise bills.',
    glow: 'rgba(255,255,255,0.08)',
  },
  {
    icon: Database,
    title: 'Data & pipelines',
    body: 'Vector stores, logs, and metrics turned into intelligence teams can act on.',
    glow: 'rgba(255,255,255,0.08)',
  },
]

export function Services() {
  const ref = useGsapReveal<HTMLDivElement>({ childSelector: '.svc-card', stagger: 0.1 })

  return (
    <section id="services" className="section-pad relative cv-auto contain-section">
      <div className="container-armory">
        <div className="max-w-[20ch] sm:max-w-[34ch] mb-12 md:mb-16">
          <p className="label-caps mb-5 text-white/70">Services</p>
          <h2 className="display-lg text-white">
            How I ship secure, AI-aware infrastructure.
          </h2>
          <p className="mt-5 text-[0.98rem] text-zinc-400 leading-relaxed max-w-[44ch]">
            Cloud, CI, and LLM serving, wired together with guardrails I stand behind.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {SERVICES.map((s) => {
            const Icon = s.icon
            return (
              <article
                key={s.title}
                className="svc-card group relative glass-card rounded-[22px] p-6 sm:p-7 opacity-0 transition-all duration-300 hover:-translate-y-1.5"
                onMouseEnter={(e) => {
                  const el = e.currentTarget
                  el.style.boxShadow = `0 0 48px ${s.glow}, inset 0 1px 0 rgba(255,255,255,0.06)`
                  el.style.borderColor = 'rgba(255,255,255,0.16)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget
                  el.style.boxShadow = ''
                  el.style.borderColor = ''
                }}
              >
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center mb-6 border border-white/10 bg-white/[0.035]">
                  <Icon size={22} weight="duotone" className="text-white/70" />
                </div>
                <h3 className="text-[1.15rem] font-semibold text-white mb-2.5 tracking-tight">{s.title}</h3>
                <p className="whitespace-pre-line text-[0.9rem] text-zinc-400 leading-relaxed">{s.body}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
