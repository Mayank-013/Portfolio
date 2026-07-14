'use client'
import { useCallback, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { PROJECTS, type Project } from './projectData'
import { ProjectRow } from './ProjectRow'
import { ProjectDetailOverlay } from './ProjectDetailOverlay'

export function ProjectsSection() {
  const [active, setActive] = useState<Project | null>(null)
  const reduce = useReducedMotion()

  const onOpen = useCallback((project: Project) => {
    setActive(project)
  }, [])

  const onClose = useCallback(() => {
    setActive(null)
  }, [])

  return (
    <>
      <section
        id="case-studies"
        className="relative w-full overflow-hidden text-black"
        style={{ background: '#f2f2f0' }}
        aria-label="Selected work"
      >
        {/* Vertical grid rails, 25% & 75% full height; 50% only on project rows */}
        <div
          className="pointer-events-none absolute inset-0 z-[2] hidden md:block"
          aria-hidden="true"
        >
          <div className="absolute inset-y-0 left-1/4 w-px bg-black/[0.08]" />
          <div className="absolute inset-y-0 left-3/4 w-px bg-black/[0.08]" />
        </div>

        {/* Intro */}
        <div className="relative z-10 border-b border-black/[0.1]">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 px-6 py-20 md:grid-cols-4 md:px-10 md:py-28 lg:px-14 lg:py-32">
            <div className="hidden md:block" aria-hidden="true" />
            <div className="md:col-span-2 md:col-start-2 lg:pr-10">
              <p className="mb-6 font-mono text-[11px] tracking-[0.22em] text-black/45 uppercase">
                Selected Work
              </p>
              <h2 className="max-w-[14ch] text-[clamp(2.4rem,5.5vw,4.75rem)] font-semibold leading-[0.95] tracking-[-0.055em] text-black">
                Systems I&apos;ve shipped
              </h2>
              <p className="mt-8 max-w-[46ch] text-[1.05rem] leading-relaxed text-black/55 md:text-[1.125rem]">
                Personal projects at the intersection of DevOps and AI infrastructure, fail-closed
                retrieval, real-time ML pipelines, and policy-gated automation I&apos;ve built and
                operated end to end.
              </p>
            </div>
            <div className="hidden md:block" aria-hidden="true" />
          </div>
        </div>

        {/* Project rows */}
        <div className="relative z-10">
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 z-[2] hidden w-px -translate-x-px bg-black/[0.08] md:block"
            aria-hidden="true"
          />
          <div className="mx-auto max-w-[1600px]">
            {PROJECTS.map((project, index) => (
              <ProjectRow
                key={project.id}
                project={project}
                index={index}
                reduce={!!reduce}
                onOpen={onOpen}
              />
            ))}
          </div>
        </div>
      </section>

      {active && <ProjectDetailOverlay project={active} onClose={onClose} />}
    </>
  )
}
