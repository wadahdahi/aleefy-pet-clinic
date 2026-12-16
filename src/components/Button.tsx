import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

/**
 * One button system for the whole site:
 *   primary   - yellow, the main action (uses the brand's ink for contrast)
 *   secondary - quiet cream surface
 *   outline   - bordered surface, for "the other" action
 *   dark      - bark, for high-emphasis dark sections
 * Sizes: md (default) and sm.
 */
type Variant = 'primary' | 'secondary' | 'outline' | 'dark'
type Size = 'md' | 'sm'

const base =
  'inline-flex items-center justify-center gap-2 rounded-2xl font-bold transition active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-on-primary shadow-sunny hover:bg-sunny-300',
  secondary: 'bg-cream-200 text-ink hover:bg-cream-300',
  outline: 'border-2 border-cream-300 bg-surface text-ink hover:border-accent',
  dark: 'bg-bark-900 text-cream-50 hover:bg-bark-700',
}

const sizes: Record<Size, string> = {
  md: 'px-6 py-3',
  sm: 'px-5 py-2.5 text-sm',
}

function classes(variant: Variant = 'primary', size: Size = 'md', extra = '') {
  return [base, variants[variant], sizes[size], extra].filter(Boolean).join(' ')
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

export function Button({ variant, size, className, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={classes(variant, size, className)} {...rest} />
}

interface LinkButtonProps extends LinkProps {
  variant?: Variant
  size?: Size
}

export function LinkButton({ variant, size, className, ...rest }: LinkButtonProps) {
  return <Link className={classes(variant, size, className)} {...rest} />
}

interface AnchorButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  size?: Size
}

export function AnchorButton({ variant, size, className, ...rest }: AnchorButtonProps) {
  return <a className={classes(variant, size, className)} {...rest} />
}
