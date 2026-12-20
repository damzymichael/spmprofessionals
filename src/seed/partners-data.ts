import type { PartnerRelationship } from '@/collections/Partners'

export type PartnerSeed = {
  name: string
  /** File in public/images/partner_logos. */
  logo: string
  showOnAbout?: boolean
  relationship?: PartnerRelationship
  description?: string
  period?: string
}

/**
 * Partners in the order of the home page logo strip.
 * The relationship, description and period of the four About-page partners are
 * ILLUSTRATIVE placeholders: confirm them with each organisation before launch.
 */
export const partnerSeedData: PartnerSeed[] = [
  {
    name: 'Central Bank of Nigeria',
    logo: 'cbn-logo.webp',
  },
  {
    name: 'Institute of Chartered Accountants of Nigeria',
    logo: 'ican.webp',
    showOnAbout: true,
    relationship: 'institutional-partner',
    description:
      'Joint continuing-professional-development sessions on public financial management, fiscal reporting and audit quality for members in the public sector.',
    period: '2019 – present',
  },
  { name: 'FrieslandCampina', logo: 'FrieslandCampina_Logo.webp' },
  { name: 'Lagos Country Club', logo: 'Lagos-Country-Club.webp' },
  { name: 'OBAU', logo: 'OBAU.webp' },
  { name: 'Plateau State Government', logo: 'plateau-logo.webp' },
  { name: 'Al-Hikmah University, Ilorin', logo: '1.webp' },
  { name: 'Kings University', logo: '2.webp' },
  { name: 'Abuja Investments Company Limited', logo: '3.webp' },
  { name: 'National Youth Service Corps', logo: '4.webp' },
  { name: 'Winners Chapel International', logo: '5.webp' },
  { name: 'Holyhill', logo: '6.webp' },
  { name: 'Nigeria Employers’ Consultative Association', logo: '7.webp' },
  {
    name: 'Chartered Institute of Taxation of Nigeria',
    logo: '8.webp',
    showOnAbout: true,
    relationship: 'technical-partner',
    description:
      'Technical input on tax-policy analysis and revenue-mobilisation studies, including peer review of our subnational revenue research.',
    period: '2022 – present',
  },
  {
    name: 'Nigerian Economic Society',
    logo: '9.webp',
    showOnAbout: true,
    relationship: 'research-collaborator',
    description:
      'Co-authored policy papers and joint presentations at the Society’s annual conference on fiscal sustainability and inclusive growth.',
    period: '2020 – present',
  },
  { name: 'Redeemed Christian Church of God', logo: '10.webp' },
  {
    name: 'Lagos Business School',
    logo: '11.webp',
    showOnAbout: true,
    relationship: 'consortium-member',
    description:
      'Fellow member of a research consortium on enterprise productivity and access to finance, sharing survey design and fieldwork across regions.',
    period: '2023 – 2025',
  },
  { name: 'Institute of Chartered Secretaries and Administrators of Nigeria', logo: '12.webp' },
  { name: 'Manufacturers Association of Nigeria', logo: '13.webp' },
]
