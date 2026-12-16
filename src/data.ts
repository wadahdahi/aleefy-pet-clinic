export interface Service {
  icon: string
  image?: string
  title: string
  description: string
}

export interface Product {
  id: string
  icon: string
  image?: string
  name: string
  category: string
  price: number
  tag?: string
}

export const services: Service[] = [
  {
    icon: '🩺',
    image: '/services/exam.jpg',
    title: 'Wellness Exams',
    description: 'Full nose-to-tail checkups that catch little issues before they become big ones.',
  },
  {
    icon: '💉',
    image: '/services/vaccines.jpg',
    title: 'Vaccinations',
    description: 'Core and lifestyle vaccines tailored to your pet’s age and adventures.',
  },
  {
    icon: '🦷',
    image: '/services/dental.jpg',
    title: 'Dental Care',
    description: 'Gentle cleanings, polishing and extractions for fresher breath and healthier gums.',
  },
  {
    icon: '✂️',
    image: '/services/grooming.jpg',
    title: 'Grooming & Spa',
    description: 'Bath, trim and pamper sessions that leave tails wagging and coats gleaming.',
  },
  {
    icon: '🏥',
    image: '/services/surgery.jpg',
    title: 'Surgery & Recovery',
    description: 'Soft-tissue and orthopedic procedures with modern monitoring and cozy aftercare.',
  },
  {
    icon: '🚑',
    image: '/services/urgent.jpg',
    title: 'Urgent Care',
    description: 'Same-day help for the sneezes, scrapes and scary-moments in between.',
  },
  {
    icon: '🔬',
    image: '/services/lab.jpg',
    title: 'Lab & Imaging',
    description: 'In-house bloodwork, X-ray and ultrasound for fast, clear answers.',
  },
  {
    icon: '🍎',
    image: '/services/nutrition.jpg',
    title: 'Nutrition Coaching',
    description: 'Weight, diet and allergy plans built around your pet’s taste and needs.',
  },
]

export const products: Product[] = [
  { id: 'kibble', icon: '🥣', image: '/products/kibble.jpg', name: 'Grain-Free Kibble', category: 'Food', price: 24, tag: 'Best seller' },
  { id: 'chews', icon: '🦴', image: '/products/chews.jpg', name: 'Dental Chew Sticks', category: 'Treats', price: 9 },
  { id: 'plush', icon: '🧸', image: '/products/plush.jpg', name: 'Squeaky Plush Toy', category: 'Play', price: 12, tag: 'New' },
  { id: 'balls', icon: '🎾', image: '/products/balls.jpg', name: 'Bounce Ball Pack', category: 'Play', price: 7 },
  { id: 'shampoo', icon: '🧴', image: '/products/shampoo.jpg', name: 'Gentle Shampoo', category: 'Grooming', price: 14 },
  { id: 'drops', icon: '💊', image: '/products/drops.jpg', name: 'Flea & Tick Drops', category: 'Health', price: 19 },
  { id: 'bed', icon: '🛏️', image: '/products/bed.jpg', name: 'Cloud Nap Bed', category: 'Comfort', price: 39, tag: 'Cozy' },
  { id: 'leash', icon: '🦮', image: '/products/leash.jpg', name: 'Soft-Woven Leash', category: 'Walks', price: 16 },
  { id: 'omega', icon: '🐟', image: '/products/omega.jpg', name: 'Omega Treat Bites', category: 'Treats', price: 11 },
  { id: 'wet', icon: '🥫', image: '/products/wet.jpg', name: 'Wet Food Variety', category: 'Food', price: 18 },
  { id: 'catnip', icon: '🧶', image: '/products/catnip.jpg', name: 'Catnip Crinkle', category: 'Cats', price: 8 },
  { id: 'brush', icon: '🪥', name: 'Cat Toothbrush Kit', category: 'Health', price: 10 },
]

export const stats: { value: string; label: string; star?: boolean }[] = [
  { value: '12k+', label: 'Happy tails' },
  { value: '15', label: 'Caring vets' },
  { value: '4.9', star: true, label: 'Clinic rating' },
  { value: '24/7', label: 'Urgent line' },
]
