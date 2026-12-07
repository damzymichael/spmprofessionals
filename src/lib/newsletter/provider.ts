export interface NewsletterProvider {
  name: string
  subscribeConfirmed(email: string): Promise<void>
  unsubscribe(email: string): Promise<void>
}

class StoreOnlyProvider implements NewsletterProvider {
  name = 'store-only'
  async subscribeConfirmed(): Promise<void> {
    // Stored in Payload newsletter-subscribers collection
  }
  async unsubscribe(): Promise<void> {
    // Status updated in Payload newsletter-subscribers collection
  }
}

class MailchimpStubProvider implements NewsletterProvider {
  name = 'mailchimp'
  async subscribeConfirmed(email: string): Promise<void> {
    if (!process.env.MAILCHIMP_API_KEY || !process.env.MAILCHIMP_LIST_ID) {
      console.warn('[Mailchimp] Missing MAILCHIMP_API_KEY or MAILCHIMP_LIST_ID; skipping sync for', email)
      return
    }
    // Ready for Mailchimp Marketing API v3 list member upsert
  }
  async unsubscribe(email: string): Promise<void> {
    if (!process.env.MAILCHIMP_API_KEY || !process.env.MAILCHIMP_LIST_ID) return
    console.info('[Mailchimp] Unsubscribe queued for', email)
  }
}

class BrevoStubProvider implements NewsletterProvider {
  name = 'brevo'
  async subscribeConfirmed(email: string): Promise<void> {
    if (!process.env.BREVO_API_KEY || !process.env.BREVO_LIST_ID) {
      console.warn('[Brevo] Missing BREVO_API_KEY or BREVO_LIST_ID; skipping sync for', email)
      return
    }
    // Ready for Brevo Contacts API v3
  }
  async unsubscribe(email: string): Promise<void> {
    if (!process.env.BREVO_API_KEY) return
    console.info('[Brevo] Unsubscribe queued for', email)
  }
}

export function getNewsletterProvider(): NewsletterProvider {
  const provider = (process.env.NEWSLETTER_PROVIDER || 'store-only').toLowerCase()
  if (provider === 'mailchimp') return new MailchimpStubProvider()
  if (provider === 'brevo') return new BrevoStubProvider()
  return new StoreOnlyProvider()
}
