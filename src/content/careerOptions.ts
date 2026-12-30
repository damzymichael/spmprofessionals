/**
 * Choices offered to HR in the admin (Careers). Icon values are names understood by
 * <Icon> in src/components/ui.tsx: to offer another icon, map it there and add it here.
 */
export const categoryIcons = [
  { label: 'Briefcase', value: 'cases' },
  { label: 'Handshake', value: 'handshake' },
  { label: 'Graduation cap', value: 'school' },
  { label: 'Open book', value: 'menu_book' },
  { label: 'Hard hat', value: 'engineering' },
  { label: 'Hand with heart', value: 'volunteer_activism' },
  { label: 'People', value: 'groups' },
  { label: 'Person', value: 'person' },
  { label: 'Person with tick', value: 'how_to_reg' },
  { label: 'Car', value: 'directions_car' },
  { label: 'Computer code', value: 'code' },
  { label: 'Headset', value: 'support_agent' },
  { label: 'Bar chart', value: 'analytics' },
  { label: 'Rising graph', value: 'trending_up' },
  { label: 'Institution', value: 'account_balance' },
  { label: 'Heart and pulse', value: 'health_and_safety' },
  { label: 'Leaf', value: 'eco' },
  { label: 'Megaphone', value: 'campaign' },
  { label: 'Award', value: 'workspace_premium' },
  { label: 'Rocket', value: 'rocket' },
  { label: 'Target', value: 'target' },
  { label: 'Clock', value: 'schedule' },
]

export const employmentTypes = [
  'Full-time',
  'Part-time',
  'Contract',
  'Internship',
  'Fellowship',
  'Consultancy',
  'Volunteer',
] as const

export const workModes = ['On-site', 'Hybrid', 'Remote'] as const
