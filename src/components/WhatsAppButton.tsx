import { FaWhatsapp } from 'react-icons/fa6'

import { site } from '@/content/site'

// First number on the contact page, in international format (Nigeria, +234).
const number = `234${site.contact.phones[0].replace(/^0/, '')}`
const message =
  "Hello SPM Professionals, I'm reaching out from your website and would like to make an enquiry about your services."
const href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`

/** Sticky "Chat with us" WhatsApp button, bottom-right on every page. Icon only on phones. */
export function WhatsAppButton() {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="whatsapp-button group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-3 rounded-full bg-spm-tangerine p-1 sm:py-2 sm:pl-2 sm:pr-5 text-white font-label text-label-lg shadow-lg shadow-black/25 transition-[background-color,transform] duration-200 hover:bg-black hover:scale-[1.03] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spm-tangerine"
    >
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-black transition-colors duration-200 group-hover:bg-spm-tangerine group-hover:text-white">
        <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  )
}
