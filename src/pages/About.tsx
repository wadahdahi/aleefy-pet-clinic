import { HeartHandshake, Sprout, Stethoscope } from 'lucide-react'
import { stats } from '../data'

const values = [
  {
    icon: <HeartHandshake className="h-6 w-6 text-accent-strong" aria-hidden="true" />,
    title: 'Gentle first',
    text: 'Low-stress handling, treats at every step, and a team that speaks pet fluently.',
  },
  {
    icon: <Stethoscope className="h-6 w-6 text-accent-strong" aria-hidden="true" />,
    title: 'Real expertise',
    text: 'Board-level vets, in-house labs and imaging, so answers come fast.',
  },
  {
    icon: <Sprout className="h-6 w-6 text-accent-strong" aria-hidden="true" />,
    title: 'Community roots',
    text: 'A neighborhood clinic that hosts adoption days and free vaccine drives.',
  },
]

export default function About() {
  return (
    <section className="mx-auto w-full max-w-[1120px] px-10 sm:px-16 py-14">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="grid gap-4">
          <span className="w-fit rounded-full bg-sunny-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sunny-600">
            About Aleefy
          </span>
          <h1 className="text-[clamp(2rem,5vw,3rem)] font-bold">A clinic that feels like a playdate</h1>
          <p className="text-ink-soft">
            Aleefy started with one simple idea: visits to the vet should be something pets
            don't dread. Sunny rooms, calm hands, and a whole lot of ear scratches.
          </p>
          <p className="text-ink-soft">
            Today we're a full-service clinic and supply shop, but every patient still gets
            the same thing we opened with — unhurried, personal care.
          </p>
        </div>
        <div className="grid place-items-center">
          <img src="/aleefy-logo.png" alt="Aleefy Pet Clinic logo" className="w-full max-w-[320px]" />
        </div>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-card border border-line bg-surface p-5 text-center shadow-soft">
            <p className="font-display text-2xl font-bold text-accent-strong">{s.value}</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {values.map((v) => (
          <article key={v.title} className="rounded-card border border-line bg-surface p-6 shadow-soft">
            <div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-cream-100">
              {v.icon}
            </div>
            <h3 className="mb-1 text-lg font-bold">{v.title}</h3>
            <p className="text-sm text-ink-soft">{v.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
