import { redirect } from 'next/navigation'

/** The Paul Alaje Colloquium now lives on its own website. */
export default function ColloquiumPage() {
  redirect('https://tpacolloquium.org')
}
