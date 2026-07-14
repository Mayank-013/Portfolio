'use client'
import type { Project } from './projectData'

type ProjectRowProps = {
  project: Project
  index: number
  reduce: boolean
  onOpen: (project: Project) => void
}

export function ProjectRow({ project, index, reduce, onOpen }: ProjectRowProps) {
  return (
    <button
      type="button"
      data-project-row
      data-index={index}
      onClick={() => onOpen(project)}
      className="project-row group relative grid w-full grid-cols-1 items-stretch border-b border-black/[0.1] bg-[#f2f2f0] text-left outline-none transition-colors duration-300 hover:bg-[#e8e8e4] focus-visible:bg-[#e8e8e4] md:min-h-[260px] md:grid-cols-4"
    >
      <div className="relative min-h-[200px] overflow-hidden border-b border-black/[0.1] md:min-h-0 md:border-r md:border-b-0">
        <div
          className={`project-image-fx absolute inset-0 origin-center transition-transform duration-500 ease-out ${
            reduce ? '' : 'group-hover:scale-[1.03]'
          }`}
          style={{ background: project.palette }}
          aria-hidden="true"
        />
        <div
          className={`pointer-events-none absolute inset-0 bg-[#f2f2f0]/45 transition-opacity duration-400 ${
            reduce ? 'opacity-0' : 'opacity-100 group-hover:opacity-0'
          }`}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
        <div className="relative z-[1] flex h-full min-h-[200px] items-end p-6 md:min-h-[260px] md:p-8">
          <span className="text-[1.65rem] font-black tracking-[-0.06em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] md:text-[1.85rem]">
            {project.client}
          </span>
        </div>
      </div>

      <div className="flex items-start border-b border-black/[0.1] px-6 py-6 font-mono text-[12px] tracking-[0.14em] text-black/45 md:items-center md:border-r md:border-b-0 md:px-8 md:py-10 md:text-[13px]">
        {project.year}
      </div>

      <div className="flex flex-col justify-center border-b border-black/[0.1] px-6 py-7 md:border-r md:border-b-0 md:px-10 md:py-10">
        <h3 className="translate-x-0 text-[1.45rem] font-semibold leading-[1.05] tracking-[-0.045em] text-black transition-transform duration-500 ease-out group-hover:translate-x-2 sm:text-[1.7rem] md:text-[1.85rem]">
          {project.title}
        </h3>
        <p className="mt-4 max-w-[42ch] text-[0.95rem] leading-relaxed text-black/55 md:text-[1rem]">
          {project.description}
        </p>
      </div>

      <div className="flex items-center justify-end px-6 py-6 md:justify-center md:px-8 md:py-10">
        <span
          className="translate-x-0 text-[1.75rem] font-light tracking-tight text-black/70 transition-transform duration-500 ease-out group-hover:translate-x-2.5 md:text-[2rem]"
          aria-hidden="true"
        >
          »
        </span>
        <span className="sr-only">Open {project.title}</span>
      </div>
    </button>
  )
}
