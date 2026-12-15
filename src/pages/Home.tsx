import { Link } from 'react-router-dom'
import { services, stats, products } from '../data'
import ServiceCard from '../components/ServiceCard'
import ProductCard from '../components/ProductCard'

export default function Home() {
  return (
    <>
      {/* hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid w-[min(1120px,100%-2.5rem)] items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div className="grid gap-6">
            <span className="w-fit rounded-full bg-leaf-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-leaf-600">
              🐾 Vet care · Store · Grooming
            </span>
            <h1 className="text-[clamp(2.4rem,6vw,4rem)] font-bold">
              Happy pets,
              <br />
              <span className="text-accent-strong">healthy</span> tails.
            </h1>
            <p className="max-w-md text-lg text-ink-soft">
              Aleefy is the friendly neighborhood clinic where checkups feel like playdates,
              and the store shelves are stocked with the good stuff.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="rounded-2xl bg-primary px-6 py-3 font-bold text-on-primary shadow-sunny transition hover:bg-sunny-500"
              >
                Book a visit
              </Link>
              <Link
                to="/store"
                className="rounded-2xl border-2 border-cream-300 bg-surface px-6 py-3 font-bold text-ink transition hover:border-accent"
              >
                Shop supplies
              </Link>
            </div>
          </div>

          <div className="relative grid place-items-center">
            <div className="absolute -inset-6 -z-10 rounded-full bg-sunny-100 blur-3xl" />
            <img
              src="/aleefy-logo.png"
              alt="Aleefy Pet Clinic logo"
              className="w-full max-w-md"
            />
          </div>
        </div>
      </section>

      {/* stats strip */}
      <section className="mx-auto w-[min(1120px,100%-2.5rem)]">
        <div className="relative grid grid-cols-2 gap-3 rounded-card border border-line bg-surface p-5 pt-8 shadow-soft md:grid-cols-4">
          <div className="absolute left-4 top-0 -translate-y-1/2 rotate-[-6deg] rounded-2xl bg-accent px-4 py-1.5 text-sm font-bold text-white shadow-lift">
            Open today 🐶
          </div>
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="flex items-center justify-center gap-1 font-display text-2xl font-bold text-accent-strong">
                {s.value}
                {s.star && (
                  <span className="inline-grid h-6 w-6 rotate-[8deg] place-items-center rounded-full bg-sunny-100 text-sm text-sunny-500">
                    ★
                  </span>
                )}
              </p>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* services preview */}
      <section className="mx-auto w-[min(1120px,100%-2.5rem)] py-16">
        <div className="mb-8 grid max-w-xl gap-3">
          <span className="w-fit rounded-full bg-sunny-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sunny-600">
            What we do
          </span>
          <h2 className="text-[clamp(1.8rem,4vw,2.6rem)] font-bold">Care for every kind of critter</h2>
          <p className="text-ink-soft">
            From routine checkups to spa days, our team treats your pet like family.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
        <div className="mt-8">
          <Link to="/services" className="font-bold text-accent-strong hover:underline">
            See all services →
          </Link>
        </div>
      </section>

      {/* store preview */}
      <section className="mx-auto w-[min(1120px,100%-2.5rem)] pb-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="grid max-w-xl gap-3">
            <span className="w-fit rounded-full bg-leaf-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-leaf-600">
              Fresh on the shelves
            </span>
            <h2 className="text-[clamp(1.8rem,4vw,2.6rem)] font-bold">Treats, toys & essentials</h2>
          </div>
          <Link to="/store" className="font-bold text-accent-strong hover:underline">
            Browse the store →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* cta */}
      <section className="mx-auto w-[min(1120px,100%-2.5rem)] pb-16">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-sunny-300 px-6 py-12 text-center shadow-lift md:px-12">
          <div className="absolute -right-6 -top-6 text-8xl opacity-30">🐕</div>
          <div className="absolute -bottom-8 -left-4 text-8xl opacity-30">🐈</div>
          <h2 className="relative text-[clamp(1.8rem,4vw,2.6rem)] font-bold text-bark-900">
            New patient? First checkup is on us.
          </h2>
          <p className="relative mx-auto mt-3 max-w-lg font-semibold text-bark-700">
            Bring your buddy in for a hello visit and meet the team.
          </p>
          <Link
            to="/contact"
            className="relative mt-6 inline-block rounded-2xl bg-bark-900 px-7 py-3 font-bold text-cream-50 transition hover:bg-bark-700"
          >
            Book the free visit
          </Link>
        </div>
      </section>
    </>
  )
}
