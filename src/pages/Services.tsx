import { services } from '../data'
import ServiceCard from '../components/ServiceCard'
import { Link } from 'react-router-dom'

export default function Services() {
  return (
    <section className="mx-auto w-[min(1120px,100%-2.5rem)] py-14">
      <div className="mb-10 grid max-w-2xl gap-3">
        <span className="w-fit rounded-full bg-sunny-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sunny-600">
          Services
        </span>
        <h1 className="text-[clamp(2rem,5vw,3rem)] font-bold">Everything your pet needs, under one roof</h1>
        <p className="text-ink-soft">
          Wellness, dental, surgery, grooming and more — with gentle handling and clear pricing.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <ServiceCard key={s.title} {...s} />
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-card border border-line bg-surface p-6 shadow-soft">
        <div>
          <h3 className="text-xl font-bold">Not sure what your pet needs?</h3>
          <p className="text-sm text-ink-soft">Tell us what's up and we'll point you the right way.</p>
        </div>
        <Link
          to="/contact"
          className="rounded-2xl bg-primary px-6 py-3 font-bold text-on-primary shadow-sunny transition hover:bg-sunny-500"
        >
          Ask the vet
        </Link>
      </div>
    </section>
  )
}
