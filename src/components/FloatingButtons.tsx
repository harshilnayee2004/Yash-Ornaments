import { PRIMARY_PHONE, getWhatsAppLink } from '../data/constants'
import { WhatsAppIcon } from './icons/Icons'

const whatsappMessage = 'Hello Yash Ornaments, I would like to inquire about your gold jewellery.'

export function FloatingButtons() {
  return (
    <a
      href={getWhatsAppLink(PRIMARY_PHONE, whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-5 z-40 flex h-14 w-14 items-center justify-center bg-navy-900 text-ivory-50 shadow-[0_8px_30px_rgba(10,26,47,0.35)] active:scale-95 sm:right-6 sm:bottom-6"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon className="h-6 w-6 text-[#25D366]" />
    </a>
  )
}
