'use client'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react'
import { ButtonLink } from './ui/Button'

export function FinalCTA() {
  const reduce = useReducedMotion()

  return (
    <section id="final-cta" className="relative section-pad overflow-hidden">
      <div className="container-armory relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="label-caps mb-6"
          >
            Get in touch
          </motion.p>

          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="display-lg text-white mb-5 max-w-[16ch] mx-auto"
          >
            Let&apos;s build{' '}
            <span className="text-white/30">reliable systems.</span>
          </motion.h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 leading-relaxed max-w-[42ch] mx-auto mb-10"
          >
            Open to full-time and contract roles, hybrid in Los Angeles or remote-friendly.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <ButtonLink href="mailto:mayankmaurya013@gmail.com" variant="primary" size="lg">
              Email Me
              <ArrowRight weight="bold" size={16} />
            </ButtonLink>
            <ButtonLink
              href="https://www.linkedin.com/in/mayank-maurya-b52710152"
              variant="secondary"
              size="lg"
            >
              LinkedIn
            </ButtonLink>
          </motion.div>
        </div>
      </div>

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }}
        aria-hidden="true"
      />
    </section>
  )
}
