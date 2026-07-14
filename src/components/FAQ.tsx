'use client'
import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { CaretDown } from '@phosphor-icons/react'
import { ButtonLink } from './ui/Button'

const FAQS = [
  {
    q: 'What do you specialize in?',
    a: 'Hybrid AI-minded DevOps and platform engineering, CI/CD at scale, Kubernetes/SRE with observability, and LLM inference workflows with policy gates and measurable outcomes.',
  },
  {
    q: 'Work authorization and relocation?',
    a: 'Authorized to work in the United States. Open to relocation for the right role and team.',
  },
  {
    q: 'When can you start?',
    a: 'Available for full-time roles around June 2027, after completing my M.S. degree. Open to earlier conversations, internships, or contract work before then.',
  },
  {
    q: 'DevOps or AI: which do you focus on?',
    a: 'Both, by design. I ship reliable platform infrastructure and apply AI where it measurably reduces toil: incident copilots, RAG tooling over internal docs, and inference serving with the same rigor as production apps.',
  },
  {
    q: 'What is your stack?',
    a: 'AWS, GCP, Kubernetes, Terraform, Jenkins and GitHub Actions, Prometheus and Grafana, Python, Go, and Bash, plus vLLM, Triton, FastAPI, and vector stores for AI workloads.',
  },
  {
    q: 'Open source and side projects?',
    a: 'GuardedSRE (policy-gated incident copilot), RAG pipelines, and CI automation tooling. See the Projects section on this site for architecture details and case studies.',
  },
  {
    q: 'How can I reach you?',
    a: 'Email mayankmaurya013@gmail.com or connect on LinkedIn at https://www.linkedin.com/in/mayank-maurya-b52710152.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState(0)
  const reduce = useReducedMotion()

  return (
    <section id="faq" className="section-pad relative cv-auto contain-section">
      <div className="container-armory">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-[48ch]">
            <p className="label-caps mb-4">FAQ</p>
            <h2 className="display-lg text-white mb-3">
              Hiring questions
            </h2>
            <p className="text-zinc-400 leading-relaxed">
              Logistics, focus areas, and how to get in touch, the details recruiters and hiring managers usually ask first.
            </p>
          </div>
          <ButtonLink href="mailto:mayankmaurya013@gmail.com" variant="secondary" size="md">
            Email Me
          </ButtonLink>
        </div>

        <div className="max-w-3xl space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-white/8 bg-white/[0.02] overflow-hidden"
              >
                <button
                  type="button"
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="text-[15px] font-medium text-white">{item.q}</span>
                  <CaretDown
                    size={16}
                    className={`text-zinc-500 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-[0.92rem] text-zinc-400 leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
