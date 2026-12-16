import { PawPrint } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-cream-50">
      <div className="mx-auto grid w-full max-w-[1120px] px-10 sm:px-16 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="grid content-start gap-3">
          <img src="/aleefy-logo.png" alt="Aleefy Pet Clinic" className="h-10 w-auto" />
          <p className="text-sm text-ink-soft">
            Gentle, playful care for the pets who make life better.
          </p>
        </div>

        <div className="grid content-start gap-2 text-sm">
          <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-ink-soft">Explore</h4>
          <Link to="/services" className="font-semibold hover:text-accent-strong">Services</Link>
          <Link to="/store" className="font-semibold hover:text-accent-strong">Pet Store</Link>
          <Link to="/about" className="font-semibold hover:text-accent-strong">About Us</Link>
          <Link to="/contact" className="font-semibold hover:text-accent-strong">Contact</Link>
        </div>

        <div className="grid content-start gap-2 text-sm">
          <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-ink-soft">Visit</h4>
          <p>14 Meadow Lane, Catford</p>
          <p>Mon–Sat · 8:00–19:00</p>
          <p>Sun · Emergency only</p>
        </div>

        <div className="grid content-start gap-2 text-sm">
          <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-ink-soft">Say hello</h4>
          <a href="tel:+10000000000" className="font-semibold hover:text-accent-strong">
            +1 (000) 000-0000
          </a>
          <a href="mailto:hello@aleefy.clinic" className="font-semibold hover:text-accent-strong">
            hello@aleefy.clinic
          </a>
          <p className="text-ink-soft">Urgent line open 24/7</p>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-ink-soft">
        <span className="inline-flex items-center gap-1.5">
          © {new Date().getFullYear()} Aleefy Pet Clinic · Made with
          <PawPrint className="h-4 w-4 text-accent" aria-hidden="true" />
        </span>
      </div>
    </footer>
  )
}
