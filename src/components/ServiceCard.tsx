import type { Service } from '../data'

export default function ServiceCard({ icon, image, title, description }: Service) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-soft transition hover:-translate-y-1 hover:border-sunny-200 hover:shadow-lift">
      <div className="relative h-40 overflow-hidden bg-cream-100">
        {image ? (
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="grid h-full place-items-center text-5xl">{icon}</div>
        )}
        <span className="absolute bottom-3 left-5 grid h-11 w-11 place-items-center rounded-2xl bg-surface/90 text-xl shadow-soft backdrop-blur">
          {icon}
        </span>
      </div>
      <div className="p-6 pt-2">
        <h3 className="mb-2 text-lg font-bold">{title}</h3>
        <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
      </div>
    </article>
  )
}
