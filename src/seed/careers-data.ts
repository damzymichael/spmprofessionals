/**
 * Starting content for Careers. Seeded by `npm run seed` (part of `npm run build`, so
 * deployments seed production), but only while the collection is empty: once HR manages
 * the records, deleted ones do not come back on the next deployment.
 */
export const jobCategorySeedData = [
  {
    title: 'Full-Time and Part-Time Jobs',
    icon: 'cases',
    description: 'Permanent and part-time roles across research, advisory, operations and communications.',
  },
  {
    title: 'Outsourced Roles',
    icon: 'handshake',
    description: 'Roles we recruit for on behalf of our clients, placing the right people in their organisations.',
  },
  {
    title: 'Internships',
    icon: 'school',
    description: 'Structured placements for students and recent graduates to gain hands-on research and consulting experience.',
  },
  {
    title: 'Research Associates and Fellowships',
    icon: 'menu_book',
    description: 'Opportunities for early-career and established researchers to lead studies and publish with SPM.',
  },
  {
    title: 'Consultants and Technical Experts',
    icon: 'engineering',
    description: 'Project-based engagements for specialists who bring sector or methodological depth to our assignments.',
  },
  {
    title: 'Volunteer Opportunities',
    icon: 'volunteer_activism',
    description: 'Support our events, colloquium, academy and outreach programmes while building your network.',
  },
] as const

const lines = (...items: string[]) => items.join('\n')

/**
 * Both jobs are seeded UNPUBLISHED. SPM supplied only the titles, plus the locations and
 * deadline of the first; everything else is draft wording for HR to confirm.
 */
export const vacancySeedData = [
  {
    title: 'Business Development Officer',
    category: 'Full-Time and Part-Time Jobs',
    employmentType: 'Full-time',
    workMode: 'On-site',
    locations: ['Osogbo', 'Owerri', 'Asaba', 'Ilorin', 'Benin City', 'Uyo', 'Abeokuta', 'Jos', 'Kaduna', 'Sokoto', 'Maiduguri', 'Makurdi'],
    department: 'Business Development',
    startDate: 'Immediate',
    deadline: '2027-01-09T12:00:00.000Z',
    summary: 'Find new clients, build lasting relationships and grow our presence in your city.',
    description:
      'SPM Professionals is recruiting Business Development Officers in 12 cities across Nigeria. You will be our representative in your city: finding organisations that can benefit from our services, building relationships with them and turning interest into signed engagements.\n\nThis role suits a confident, self-driven person who knows their local market and enjoys meeting people.',
    responsibilities: lines(
      'Identify and approach potential clients in your city and its surroundings',
      'Build and maintain good relationships with clients and partners',
      'Present SPM services to businesses, institutions and government agencies',
      'Prepare proposals and follow them up until a decision is made',
      'Keep accurate records of leads and report progress every week',
      'Share feedback on local market needs and competitors',
    ),
    requirements: lines(
      'Bachelor’s degree or HND in Business, Marketing, Economics or a related field',
      'At least 2 years’ experience in business development, sales or marketing',
      'Strong communication, presentation and negotiation skills',
      'Resident in, or willing to relocate to, one of the listed cities',
      'Able to work with little supervision and meet targets',
    ),
    desirable: lines(
      'Experience in consulting, research or professional services',
      'Existing network of business or public-sector contacts',
      'Fluency in a language spoken in the location',
    ),
  },
  {
    title: 'Professional Driver',
    category: 'Full-Time and Part-Time Jobs',
    employmentType: 'Full-time',
    workMode: 'On-site',
    locations: ['Abuja'],
    department: 'Operations',
    startDate: 'Immediate',
    deadline: null,
    summary: 'Drive staff and guests safely and on time, and keep the vehicle in good condition.',
    description:
      'We are looking for a reliable and courteous Professional Driver to transport staff, guests and documents. You will plan your routes, keep to schedule and look after the vehicle assigned to you.',
    responsibilities: lines(
      'Drive staff and guests to meetings, events and the airport safely and on time',
      'Plan routes with traffic, weather and security in mind',
      'Check the vehicle every day and report faults early',
      'Keep the vehicle clean, fuelled and serviced on schedule',
      'Keep trip, fuel and maintenance records up to date',
      'Deliver and collect documents and parcels when needed',
    ),
    requirements: lines(
      'Valid Nigerian driver’s licence',
      'At least 3 years’ experience as a professional or corporate driver',
      'Clean driving record and good knowledge of traffic rules',
      'Good knowledge of roads in and around the location',
      'Able to read, write and communicate in basic English',
      'Punctual, discreet and well presented',
    ),
    desirable: lines('Basic vehicle maintenance knowledge', 'Defensive driving or first-aid training'),
  },
] as const
