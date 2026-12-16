const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

/** Format a price consistently across the site: 24 -> "$24", 24.5 -> "$24.50". */
export function money(value: number): string {
  return currency.format(value)
}
