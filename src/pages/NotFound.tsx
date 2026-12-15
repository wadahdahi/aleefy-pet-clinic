import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="mx-auto grid w-[min(1120px,100%-2.5rem)] justify-items-center gap-4 py-24 text-center">
      <span className="text-6xl">🐾</span>
      <h1 className="text-4xl font-bold">This trail went cold</h1>
      <p className="max-w-sm text-ink-soft">
        We couldn't find that page. Maybe it wandered off chasing a squirrel.
      </p>
      <Link
        to="/"
        className="rounded-2xl bg-primary px-6 py-3 font-bold text-on-primary shadow-sunny transition hover:bg-sunny-500"
      >
        Back home
      </Link>
    </section>
  )
}
