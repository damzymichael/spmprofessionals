import type { Payload } from 'payload'

import { seedCareers } from './seedCareers'
import { seedCaseStudies } from './seedCaseStudies'
import { seedIndices } from './seedIndices'
import { seedInsights } from './seedInsights'
import { seedProjects } from './seedProjects'
import { seedPublications } from './seedPublications'
import { seedLeadership } from './seedLeadership'
import { seedPartners } from './seedPartners'
import { seedTestimonials } from './seedTestimonials'

type Options = Parameters<typeof seedIndices>[1]

/** Seeds every content type (indices, projects, insight articles, testimonials, partners, leadership, case studies, research publications, careers). Idempotent: only missing records are created. */
export async function seedAll(payload: Payload, options: Options = {}) {
  const indices = await seedIndices(payload, options)
  const projects = await seedProjects(payload)
  const insights = await seedInsights(payload)
  const testimonials = await seedTestimonials(payload)
  const partners = await seedPartners(payload)
  const leadership = await seedLeadership(payload)
  const caseStudies = await seedCaseStudies(payload)
  const publications = await seedPublications(payload)
  const careers = await seedCareers(payload)
  return { indices, projects, insights, testimonials, partners, leadership, caseStudies, publications, careers }
}
