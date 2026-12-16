import { PawPrint } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="mx-auto grid w-full max-w-[1120px] px-10 sm:px-16 justify-items-center gap-4 py-24 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-full bg-sunny-100 text-sunny-600">
        <PawPrint className="h-10 w-10" aria-hidden="true" />
      </span>
      <h1 className="text-4xl font-bold">This trail went cold</h1>
      <p className="max-w-sm text-ink-soft">
        We couldn't find that page. Maybe it wandered off chasing a squirrel.
      </p>
      <Link
        to="/"
        className="rounded-2xl bg-primary px-6 py-3 font-bold text-on-primary shadow-sunny transition hover:bg-sunny-300"
      >
        Back home
      </Link>
    </section>
  )
}
