import { useState, type FormEvent } from 'react'
import { Clock, Mail, MapPin, Moon, PartyPopper, Phone, Siren } from 'lucide-react'
import Field from '../components/Field'

const initial = { name: '', email: '', pet: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    // Front-end only for now; wire to a booking API later.
    setSent(true)
    setForm(initial)
  }

  return (
    <section className="mx-auto grid w-full max-w-[1120px] px-10 sm:px-16 gap-10 py-14 md:grid-cols-[1fr_380px]">
      <div className="grid content-start gap-5">
        <span className="w-fit rounded-full bg-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-strong">
          Contact
        </span>
        <h1 className="text-[clamp(2rem,5vw,3rem)] font-bold">Book a visit or just say hi</h1>
        <p className="max-w-lg text-ink-soft">
          Tell us a little about your pet and we'll get back to you with a time that works.
        </p>

        {sent ? (
          <div className="grid max-w-lg justify-items-start gap-3 rounded-card border border-leaf-200 bg-leaf-50 p-8">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-leaf-100 text-leaf-600">
              <PartyPopper className="h-7 w-7" aria-hidden="true" />
            </span>
            <h3 className="text-xl font-bold">Request sent!</h3>
            <p className="text-sm text-ink-soft">
              We'll reach out shortly. For anything urgent, call our 24/7 line.
            </p>
            <button
              onClick={() => setSent(false)}
              className="mt-2 rounded-2xl bg-primary px-5 py-2.5 text-sm font-bold text-on-primary shadow-sunny"
            >
              Send another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid max-w-lg gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Your name"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                placeholder="Jamie"
                required
              />
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                placeholder="jamie@example.com"
                required
              />
            </div>
            <Field
              label="Pet's name & kind"
              value={form.pet}
              onChange={(v) => setForm({ ...form, pet: v })}
              placeholder="Mochi, a very good cat"
            />
            <label className="grid gap-1.5">
              <span className="text-sm font-bold">How can we help?</span>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="A checkup, grooming, a question about food…"
                className="rounded-2xl border border-line bg-surface px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15"
              />
            </label>
            <button
              type="submit"
              className="w-fit rounded-2xl bg-primary px-6 py-3 font-bold text-on-primary shadow-sunny transition hover:bg-sunny-300"
            >
              Send request
            </button>
          </form>
        )}
      </div>

      <aside className="h-fit grid gap-4">
        <div className="rounded-card border border-line bg-surface p-6 shadow-soft">
          <h3 className="mb-3 text-lg font-bold">Visit us</h3>
          <ul className="grid gap-2.5 text-sm text-ink-soft">
            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-accent-strong" aria-hidden="true" />
              14 Meadow Lane, Catford
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-accent-strong" aria-hidden="true" />
              Mon–Sat · 8:00–19:00
            </li>
            <li className="flex items-center gap-2.5">
              <Moon className="h-4 w-4 shrink-0 text-accent-strong" aria-hidden="true" />
              Sun · Emergency only
            </li>
          </ul>
        </div>
        <div className="rounded-card border border-line bg-surface p-6 shadow-soft">
          <h3 className="mb-3 text-lg font-bold">Reach us</h3>
          <ul className="grid gap-2.5 text-sm">
            <li>
              <a
                href="tel:+10000000000"
                className="flex items-center gap-2.5 font-semibold hover:text-accent-strong"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                +1 (000) 000-0000
              </a>
            </li>
            <li>
              <a
                href="mailto:hello@aleefy.clinic"
                className="flex items-center gap-2.5 font-semibold hover:text-accent-strong"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                hello@aleefy.clinic
              </a>
            </li>
          </ul>
          <div className="mt-4 flex items-start gap-2 rounded-2xl bg-accent/10 p-3 text-xs font-semibold text-accent-strong">
            <Siren className="h-4 w-4 shrink-0" aria-hidden="true" />
            Urgent line open 24/7 for emergencies
          </div>
        </div>
      </aside>
    </section>
  )
}
