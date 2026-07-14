'use client'
import { useInViewRef } from '../hooks/useInView'

const LINE =
  'Python · Bash · Go · Jenkins · GitHub Actions · Docker · Kubernetes · AWS · GCP · Terraform · Prometheus · Grafana · vLLM · Triton · Argo CD · Ansible · …  ·  '

function Row({
  className,
  opacity = 1,
  weight = 500,
}: {
  className: string
  opacity?: number
  weight?: number
}) {
  return (
    <div className="overflow-hidden whitespace-nowrap" style={{ opacity }}>
      <div className={className}>
        {[0, 1].map((i) => (
          <span
            key={i}
            className="px-6 text-[clamp(1.55rem,4vw,2.85rem)] tracking-[-0.03em] text-zinc-100"
            style={{ fontWeight: weight }}
          >
            {LINE}
          </span>
        ))}
      </div>
    </div>
  )
}

export function MarqueeBand() {
  const { ref, inView } = useInViewRef<HTMLElement>({ rootMargin: '20% 0px', threshold: 0 })

  return (
    <section
      ref={ref}
      id="marquee"
      className={`relative overflow-hidden py-12 md:py-16 cv-auto contain-section ${inView ? '' : 'anim-paused'}`}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#030303] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#030303] to-transparent sm:w-28" />

      <div className="marquee-fade flex flex-col gap-3 sm:gap-5">
        <Row className="marquee-track" weight={600} />
        <Row className="marquee-track-reverse" opacity={0.38} weight={500} />
        <Row className="marquee-track-slow" opacity={0.16} weight={400} />
      </div>
    </section>
  )
}
