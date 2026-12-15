import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../store/cart-context'
import Field from '../components/Field'

const initial = {
  name: '',
  email: '',
  phone: '',
  address: '',
  pet: '',
  notes: '',
  fulfilment: 'Pickup at clinic',
}

export default function Checkout() {
  const { lines, count, total, clear } = useCart()
  const [form, setForm] = useState(initial)
  const [placed, setPlaced] = useState<{ orderNo: string; total: number } | null>(null)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    // Front-end only for now; wire to an ordering API later.
    const orderNo = `ALF-${Math.floor(1000 + Math.random() * 9000)}`
    setPlaced({ orderNo, total })
    clear()
    setForm(initial)
  }

  if (placed) {
    return (
      <section className="mx-auto grid w-[min(1120px,100%-2.5rem)] justify-items-start gap-4 py-20">
        <span className="text-6xl">🎉</span>
        <h1 className="text-[clamp(2rem,5vw,3rem)] font-bold">Order placed!</h1>
        <p className="text-ink-soft">
          Order <strong className="text-ink">{placed.orderNo}</strong> for ${placed.total} is in.
          We’ll email a confirmation and have it ready soon.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/store"
            className="rounded-2xl bg-primary px-6 py-3 font-bold text-on-primary shadow-sunny transition hover:bg-sunny-500"
          >
            Keep shopping
          </Link>
          <Link
            to="/"
            className="rounded-2xl border-2 border-cream-300 bg-surface px-6 py-3 font-bold text-ink transition hover:border-accent"
          >
            Back home
          </Link>
        </div>
      </section>
    )
  }

  if (lines.length === 0) {
    return (
      <section className="mx-auto grid w-[min(1120px,100%-2.5rem)] justify-items-start gap-4 py-20">
        <span className="text-5xl">🛒</span>
        <h1 className="text-[clamp(2rem,5vw,3rem)] font-bold">Nothing to check out</h1>
        <p className="text-ink-soft">Your cart is empty — add a treat or two first.</p>
        <Link
          to="/store"
          className="rounded-2xl bg-primary px-6 py-3 font-bold text-on-primary shadow-sunny transition hover:bg-sunny-500"
        >
          Go to the store
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto w-[min(1120px,100%-2.5rem)] py-14">
      <div className="mb-8 grid gap-3">
        <span className="w-fit rounded-full bg-sunny-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sunny-600">
          Checkout
        </span>
        <h1 className="text-[clamp(2rem,5vw,3rem)] font-bold">Almost there</h1>
        <p className="text-ink-soft">Tell us where to send the goods and who they’re for.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <form onSubmit={handleSubmit} className="grid gap-4 rounded-card border border-line bg-surface p-6 shadow-soft">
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
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Phone"
              type="tel"
              value={form.phone}
              onChange={(v) => setForm({ ...form, phone: v })}
              placeholder="+1 000 000 0000"
            />
            <Field
              label="Pet's name (optional)"
              value={form.pet}
              onChange={(v) => setForm({ ...form, pet: v })}
              placeholder="Mochi"
            />
          </div>
          <Field
            label="Delivery address"
            value={form.address}
            onChange={(v) => setForm({ ...form, address: v })}
            placeholder="Street, city, postcode"
            required
          />

          <fieldset className="grid gap-2">
            <legend className="mb-1 text-sm font-bold">How would you like it?</legend>
            {['Pickup at clinic', 'Delivery'].map((option) => (
              <label
                key={option}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                  form.fulfilment === option
                    ? 'border-accent bg-accent/5 text-ink'
                    : 'border-line text-ink-soft hover:border-cream-300'
                }`}
              >
                <input
                  type="radio"
                  name="fulfilment"
                  value={option}
                  checked={form.fulfilment === option}
                  onChange={() => setForm({ ...form, fulfilment: option })}
                  className="accent-[#00b0f8]"
                />
                {option}
              </label>
            ))}
          </fieldset>

          <label className="grid gap-1.5">
            <span className="text-sm font-bold">Notes for the team</span>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Gate code, best time, anything we should know…"
              className="rounded-2xl border border-line bg-surface px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15"
            />
          </label>

          <button
            type="submit"
            className="w-fit rounded-2xl bg-primary px-6 py-3 font-bold text-on-primary shadow-sunny transition hover:bg-sunny-500"
          >
            Place order · ${total}
          </button>
        </form>

        <aside className="h-fit rounded-card border border-line bg-surface p-6 shadow-soft lg:sticky lg:top-24">
          <h2 className="mb-4 text-lg font-bold">Order summary</h2>
          <ul className="grid gap-3">
            {lines.map((line) => (
              <li key={line.product.id} className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-cream-100 text-lg">
                  {line.product.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{line.product.name}</p>
                  <p className="text-xs text-ink-soft">
                    ${line.product.price} × {line.qty}
                  </p>
                </div>
                <span className="text-sm font-bold">${line.product.price * line.qty}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
            <span className="font-bold">Total ({count})</span>
            <span className="font-display text-xl font-bold">${total}</span>
          </div>
          <Link
            to="/cart"
            className="mt-4 block w-full rounded-2xl bg-cream-200 py-2.5 text-center text-sm font-bold text-ink-soft transition hover:text-ink"
          >
            Edit cart
          </Link>
        </aside>
      </div>
    </section>
  )
}
