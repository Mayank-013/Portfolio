'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { Graph } from '@phosphor-icons/react'

const TABS = [
  {
    id: 'build-systems',
    label: 'Build systems',
    headline: 'CI/CD pipelines that teams trust at scale.',
    body: 'Jenkins and GitHub Actions wired to Docker builds, Terraform plans, and gated deploys, 1,000+ daily releases without sacrificing review.',
    point: 'Python · Bash · Go · Argo CD · Ansible',
  },
  {
    id: 'kubernetes-sre',
    label: 'Kubernetes / SRE',
    headline: 'Clusters that stay observable under load.',
    body: 'Kubernetes on AWS and GCP with Prometheus, Grafana, and policy-gated remediation, the GuardedSRE pattern I use for incident copilots.',
    point: 'Prometheus · Grafana · OPA · kubectl automation',
  },
  {
    id: 'llm-inference',
    label: 'LLM inference',
    headline: 'Models served with the same rigor as production apps.',
    body: 'vLLM and Triton behind autoscaling endpoints, cost-aware batching, and eval hooks so inference stays fast and measurable.',
    point: 'vLLM · Triton · RAG · vector stores',
  },
  {
    id: 'developer-tooling',
    label: 'Developer tooling',
    headline: 'Internal tools that shrink toil, not add it.',
    body: 'CLI helpers, guarded agents in CI, and RAG pipelines over internal docs, automation where it earns its keep for the team.',
    point: 'FastAPI · Qdrant · LLM tools in CI',
  },
]

export function FeatureTabs() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const tab = TABS[active]

  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => {
      setActive((v) => (v + 1) % TABS.length)
    }, 4200)
    return () => clearInterval(id)
  }, [reduce])

  return (
    <section id="features" className="section-pad relative cv-auto contain-section">
      <div className="container-armory">
        <div className="max-w-[52ch] mb-10">
          <p className="label-caps mb-4">Focus areas</p>
          <h2 className="display-lg text-white mb-4">
            Where I go deep
          </h2>
          <p className="text-zinc-400 leading-relaxed">
            Hybrid DevOps and AI infrastructure, the stacks I&apos;ve shipped in production and the projects I keep pushing forward.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {TABS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(i)}
              className={`px-4 py-2 rounded-full text-[11px] font-mono tracking-[0.14em] uppercase transition-all ${
                i === active
                  ? 'bg-white text-black'
                  : 'border border-white/10 text-zinc-400 hover:text-white hover:border-white/25'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="glass-card rounded-[28px] p-8 md:p-10"
            >
              <h3 className="text-[1.6rem] md:text-[1.9rem] font-bold tracking-[-0.025em] text-white leading-tight mb-4">
                {tab.headline}
              </h3>
              <p className="text-zinc-400 leading-relaxed mb-6 max-w-[48ch]">{tab.body}</p>
              <p className="text-[13px] font-mono text-white/70">{tab.point}</p>
            </motion.div>
          </AnimatePresence>

          {/* Knowledge Map visual */}
          <div className="glass-card rounded-[28px] p-6 md:p-8 relative overflow-hidden min-h-[280px]">
            <div className="flex items-center justify-between mb-6">
              <p className="label-caps">Knowledge Map</p>
              <Graph size={18} className="text-zinc-500" />
            </div>
            <div className="relative h-[200px]">
              {[
                { x: '50%', y: '45%', r: 18, c: '#ffffff' },
                { x: '22%', y: '28%', r: 12, c: '#a3a3a3' },
                { x: '78%', y: '30%', r: 12, c: '#d4d4d4' },
                { x: '28%', y: '72%', r: 10, c: '#737373' },
                { x: '70%', y: '70%', r: 11, c: '#525252' },
                { x: '48%', y: '18%', r: 8, c: '#e5e5e5' },
              ].map((n, i) => (
                <div
                  key={i}
                  className="absolute rounded-full border"
                  style={{
                    left: n.x,
                    top: n.y,
                    width: n.r * 2,
                    height: n.r * 2,
                    transform: 'translate(-50%, -50%)',
                    background: `${n.c}22`,
                    borderColor: `${n.c}66`,
                    boxShadow: `0 0 20px ${n.c}33`,
                  }}
                />
              ))}
              <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
                <line x1="50%" y1="45%" x2="22%" y2="28%" stroke="rgba(255,255,255,0.12)" />
                <line x1="50%" y1="45%" x2="78%" y2="30%" stroke="rgba(255,255,255,0.12)" />
                <line x1="50%" y1="45%" x2="28%" y2="72%" stroke="rgba(255,255,255,0.12)" />
                <line x1="50%" y1="45%" x2="70%" y2="70%" stroke="rgba(255,255,255,0.12)" />
                <line x1="50%" y1="45%" x2="48%" y2="18%" stroke="rgba(255,255,255,0.12)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
