import { notFound } from 'next/navigation'

// The app has two root layouts ((frontend) and (payload)), so unmatched URLs
// would otherwise get Next's built-in 404. Route them to (frontend)/not-found.tsx.
export default function CatchAll() {
  notFound()
}
