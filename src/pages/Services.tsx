import { services } from "../data";
import ServiceCard from "../components/ServiceCard";
import { LinkButton } from "../components/Button";

export default function Services() {
  return (
    <section className="mx-auto w-full mt-10 px-10 sm:px-16 xl:px-34">
      <div className="mb-10 grid max-w-2xl gap-3">
        <h1 className="text-[clamp(2rem,5vw,3rem)] font-bold">
          Everything your pet needs, under one roof
        </h1>
        <p className="text-ink-soft">
          Wellness, dental, surgery, grooming and more — with gentle handling
          and clear pricing.
        </p>
        <span className="w-fit rounded-full bg-sunny-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sunny-600">
          Services
        </span>
      </div>

      <div className="grid gap-4 xl:gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((s) => (
          <ServiceCard key={s.title} {...s} />
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-card border border-line bg-surface p-6 shadow-soft">
        <div>
          <h3 className="text-xl font-bold">Not sure what your pet needs?</h3>
          <p className="text-sm text-ink-soft">
            Tell us what's up and we'll point you the right way.
          </p>
        </div>
        <LinkButton to="/contact">Ask the vet</LinkButton>
      </div>
    </section>
  );
}
