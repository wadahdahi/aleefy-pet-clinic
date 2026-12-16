export interface Testimonial {
  quote: string
  name: string
  pet: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Mochi used to shake in the car the whole way to the vet. Now she trots in expecting treats. The team is patient in a way I did not know clinics could be.',
    name: 'Sara',
    pet: 'Mochi the cat',
  },
  {
    quote:
      'They caught Biscuit’s dental issue early during a routine checkup and walked me through every option without a hint of pressure. Clear, kind, honest.',
    name: 'Daniel',
    pet: 'Biscuit the beagle',
  },
  {
    quote:
      'Emergency at 11pm and someone answered. We were seen within twenty minutes and home with a calm pup. I will never go anywhere else.',
    name: 'Priya',
    pet: 'Nova the husky',
  },
]
