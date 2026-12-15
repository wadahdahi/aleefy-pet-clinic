import type { Service } from '../data'

export default function ServiceCard({ icon, title, description }: Service) {
  return (
    <article className="group rounded-card border border-line bg-surface p-6 shadow-soft transition hover:-translate-y-1 hover:border-sunny-200 hover:shadow-lift">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-sunny-50 text-2xl transition group-hover:bg-sunny-100">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-bold">{title}</h3>
      <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
    </article>
  )
}
