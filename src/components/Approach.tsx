
'use client'
import { Eye, Rocket, ShieldCheck, ClipboardText } from '@phosphor-icons/react'
import { useGsapReveal } from '../hooks/useGsapReveal'

const ITEMS = [
  {
    icon: Eye,
    num: '01',
    title: 'Observe & measure',
    body: 'I start with metrics, logs, and traces, baselines before any automation touches production.',
  },
  {
    icon: Rocket,
    num: '02',
    title: 'Automate the path',
    body: 'Repeatable steps become pipelines and runbooks so teams stop doing the same manual triage twice.',
  },
  {
    icon: ShieldCheck,
    num: '03',
    title: 'Gate risky actions',
    body: 'Policy checks and approval gates sit between intent and kubectl, fail closed when context is missing.',
  },
  {
    icon: ClipboardText,
    num: '04',
    title: 'Verify & document',
    body: 'Every change gets a health check and a paper trail. I close loops with postmortems teams can learn from.',
  },
]

export function Approach() {
  const ref = useGsapReveal<HTMLDivElement>({ childSelector: '.approach-card', stagger: 0.12 })

  return (
    <section id="approach" className="section-pad relative">
      <div className="container-armory">
        <div className="max-w-[52ch] mb-12">
          <p className="label-caps mb-4">How I work</p>
          <h2 className="display-lg text-white mb-4">
            Built for the long term
          </h2>
          <p className="text-zinc-400 leading-relaxed">
            I don&apos;t just ship configs. I design systems that stay observable, safe, and boring in production.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.title}
                className="approach-card opacity-0 glass-card rounded-3xl p-7 hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="w-11 h-11 rounded-2xl border border-white/10 bg-white/[0.04] flex items-center justify-center">
                    <Icon size={22} weight="duotone" className="text-white/70" />
                  </div>
                  <span className="text-[2rem] font-bold font-mono text-white/10">{item.num}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">{item.title}</h3>
                <p className="text-[0.92rem] text-zinc-400 leading-relaxed">{item.body}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
