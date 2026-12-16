import { Cat, Dog, Heart, PawPrint, Star, Stethoscope } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services, stats, products } from '../data'
import ServiceCard from '../components/ServiceCard'
import ProductCard from '../components/ProductCard'
import TestimonialSlider from '../components/TestimonialSlider'
import { LinkButton } from '../components/Button'

export default function Home() {
  return (
    <>
      {/* hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1120px] px-10 sm:px-16 items-center gap-2 py-14 md:grid-cols-2 md:py-20">
          <div className="grid gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-leaf-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-leaf-600">
              <PawPrint className="h-4 w-4" aria-hidden="true" />
              Vet care · Store · Grooming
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
              <LinkButton to="/contact">Book a visit</LinkButton>
              <LinkButton to="/store" variant="outline">
                Shop supplies
              </LinkButton>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
            <div className="absolute inset-8 -z-10 rounded-full bg-sunny-100 blur-3xl" />
            {/* one transparent dog + cat photo, no frame or background */}
            <div className="relative flex items-end justify-center">
              <img
                src="/hero/cat-dog-being-affectionate-showing-love-towards-each-other.webp"
                alt=""
                className="w-full drop-shadow-[0_18px_24px_rgba(58,43,24,0.15)]"
              />
            </div>
            <span className="absolute -left-2 top-2 grid h-12 w-12 rotate-[-10deg] place-items-center rounded-2xl bg-sunny-100 text-sunny-600 shadow-soft">
              <Heart className="h-6 w-6 fill-current" />
            </span>
            <span className="absolute -right-1 top-1/3 grid h-12 w-12 rotate-[8deg] place-items-center rounded-full bg-surface text-accent-strong shadow-lift">
              <Stethoscope className="h-6 w-6" />
            </span>
          </div>
        </div>
      </section>

      {/* stats strip */}
      <section className="mx-auto w-full max-w-[1120px] px-10 sm:px-16">
        <div className="relative mx-auto grid max-w-3xl grid-cols-2 gap-3 rounded-card border border-line bg-surface p-5 pt-8 shadow-soft sm:grid-cols-4">
          <div className="absolute left-4 top-0 inline-flex -translate-y-1/2 rotate-[-6deg] items-center gap-1.5 rounded-2xl bg-accent px-4 py-1.5 text-sm font-bold text-bark-900 shadow-lift">
            <Dog className="h-4 w-4" aria-hidden="true" />
            Open today
          </div>
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="flex items-center justify-center gap-1 font-display text-3xl font-bold text-accent-strong">
                {s.value}
                {s.star && (
                  <Star
                    className="h-5 w-5 rotate-[8deg] fill-sunny-400 text-sunny-400"
                    aria-hidden="true"
                  />
                )}
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* services preview */}
      <section className="mx-auto w-full max-w-[1120px] px-10 py-16 sm:px-16">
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
      <section className="mx-auto w-full max-w-[1120px] px-10 sm:px-16 pb-16">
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

      {/* testimonials */}
      <section className="mx-auto w-full max-w-[1120px] px-10 sm:px-16 pb-16">
        <div className="mb-8 text-center">
          <span className="mx-auto inline-block w-fit rounded-full bg-leaf-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-leaf-600">
            Happy tails
          </span>
          <h2 className="mt-3 text-[clamp(1.8rem,4vw,2.6rem)] font-bold">
            Pet parents love us
          </h2>
        </div>
        <TestimonialSlider />
      </section>

      {/* cta */}
      <section className="mx-auto w-full max-w-[1120px] px-10 sm:px-16 pb-16">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2.5rem] bg-sunny-300 px-6 py-12 text-center shadow-lift md:px-12">
          <Dog
            className="absolute -right-6 -top-6 h-28 w-28 text-bark-900/15"
            aria-hidden="true"
          />
          <Cat
            className="absolute -bottom-8 -left-4 h-28 w-28 text-bark-900/15"
            aria-hidden="true"
          />
          <h2 className="relative text-[clamp(1.8rem,4vw,2.6rem)] font-bold text-bark-900">
            New patient? First checkup is on us.
          </h2>
          <p className="relative mx-auto mt-3 max-w-lg font-semibold text-bark-700">
            Bring your buddy in for a hello visit and meet the team.
          </p>
          <LinkButton to="/contact" variant="dark" className="relative mt-6">
            Book the free visit
          </LinkButton>
        </div>
      </section>
    </>
  )
}
