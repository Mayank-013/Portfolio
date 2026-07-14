const INTEGRATIONS = [
  'Jenkins', 'GitHub Actions', 'Docker', 'Kubernetes', 'AWS', 'GCP',
  'Terraform', 'Prometheus', 'Grafana', 'vLLM', 'Argo CD', 'Ansible',
]

function PillRow({ items, className }: { items: string[]; className: string }) {
  const doubled = [...items, ...items]
  return (
    <div className="overflow-hidden">
      <div className={`${className} gap-3`}>
        {doubled.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="shrink-0 px-5 py-3 rounded-2xl border border-white/10 bg-white/[0.03] text-[14px] font-medium text-zinc-300 hover:border-white/25 hover:text-white transition-colors"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Integrations() {
  const row1 = INTEGRATIONS.slice(0, 6)
  const row2 = INTEGRATIONS.slice(6)

  return (
    <section id="integrations" className="section-pad relative cv-auto contain-section overflow-hidden">
      <div className="container-armory mb-12 md:mb-16">
        <p className="label-caps mb-5">Integrations</p>
        <p className="display-lg text-white max-w-[16ch] sm:max-w-[28ch] md:max-w-[32ch]">
          I connect the tools that keep pipelines and models in sync.
        </p>
        <p className="mt-5 text-zinc-400 leading-relaxed max-w-[44ch]">
          From CI runners to observability stacks, integrations I rely on to ship and watch production.
        </p>
      </div>

      <div className="marquee-fade flex flex-col gap-3 sm:gap-4">
        <PillRow items={row1} className="marquee-track flex" />
        <PillRow items={row2} className="marquee-track-reverse flex" />
      </div>
    </section>
  )
}
