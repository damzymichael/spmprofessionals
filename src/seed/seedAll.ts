import type { Payload } from 'payload'

import { seedCaseStudies } from './seedCaseStudies'
import { seedIndices } from './seedIndices'
import { seedInsights } from './seedInsights'
import { seedProjects } from './seedProjects'
import { seedPublications } from './seedPublications'
import { seedTestimonials } from './seedTestimonials'

type Options = Parameters<typeof seedIndices>[1]

/** Seeds every content type (indices, projects, insight articles, testimonials, case studies, research publications). Idempotent: only missing records are created. */
export async function seedAll(payload: Payload, options: Options = {}) {
  const indices = await seedIndices(payload, options)
  const projects = await seedProjects(payload)
  const insights = await seedInsights(payload)
  const testimonials = await seedTestimonials(payload)
  const caseStudies = await seedCaseStudies(payload)
  const publications = await seedPublications(payload)
  return { indices, projects, insights, testimonials, caseStudies, publications }
}
