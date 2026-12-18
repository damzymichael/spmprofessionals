/**
 * Testimonials as currently published on the home page.
 *
 * Seeded into the `testimonials` collection by `npm run seed` (part of `npm run build`,
 * so Vercel deployments seed production). Matched by name + quote; existing records are
 * never changed, so edits made in the admin are kept. `photo` is a file in
 * public/images/testimonials, uploaded to Media on first seed.
 */
export type TestimonialSeed = {
  name: string
  role: string
  organisation?: string
  quote: string
  photo?: string
  rating?: number
  showOnHome?: boolean
}

export const testimonialSeedData: TestimonialSeed[] = [
  {
    name: 'Boluwatife Lounge',
    role: 'GM',
    organisation: 'Arith & Paul Media',
    photo: 'boluwatife-lounge.webp',
    quote:
      'Working with SPM was a turning point for us. Their guidance improved our financial structure, empowered our workforce, and helped us achieve significant and measurable operational improvements.',
    showOnHome: true,
  },
  {
    name: 'Joan',
    role: 'HR',
    organisation: 'Media Treat',
    photo: 'joan.webp',
    quote:
      'SPM exceeded our expectations with practical insights and strategic recommendations that greatly improved our operations, strengthened our team, and positioned our organization for long-term success.',
    showOnHome: true,
  },
  {
    name: 'Grace Daodu',
    role: 'Business Developer',
    photo: 'grace-daodu.webp',
    quote:
      'Their expertise helped us refine our business processes and increase efficiency across departments. SPM delivered exceptional value and truly understood our organizational challenges and goals.',
    showOnHome: true,
  },
]
