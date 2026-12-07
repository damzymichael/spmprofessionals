export type AnalyticsEventName =
  | 'enquiry_submit'
  | 'download'
  | 'newsletter_subscribe'
  | 'outbound_click'
  | 'journal_submit_click'
  | 'colloquium_register_click'
  | 'academy_apply_click'
  | 'search'

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined') return

  const consent = window.localStorage.getItem('spm_analytics_consent')
  if (consent !== 'granted') return

  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void
    plausible?: (event: string, opts?: { props?: Record<string, unknown> }) => void
  }

  if (typeof w.gtag === 'function') {
    w.gtag('event', eventName, params || {})
  }
  if (typeof w.plausible === 'function') {
    w.plausible(eventName, { props: params })
  }
}
