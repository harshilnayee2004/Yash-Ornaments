import { CONTACTS, getTelLink, getWhatsAppLink } from '../../data/constants'
import { PhoneIcon, WhatsAppIcon } from '../icons/Icons'
import { SectionHeading } from '../ui/SectionHeading'

export function QuickContact() {
  return (
    <section id="contact" className="section-light section-padding">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          label="Contact"
          title="Speak With Our Team"
          subtitle="Choose the department that fits your enquiry. One tap to call or message."
        />

        <div className="divide-y divide-ivory-300 border border-ivory-300 bg-ivory-50">
          {CONTACTS.map((contact) => (
            <div
              key={contact.id}
              className="flex flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8"
            >
              <div>
                <h3 className="font-display text-xl text-ink">{contact.department}</h3>
                <p className="mt-1 text-[15px] text-ink-muted">{contact.display}</p>
              </div>
              <div className="flex gap-2 sm:shrink-0">
                <a
                  href={getTelLink(contact.phone)}
                  className="flex flex-1 items-center justify-center gap-2 border border-navy-900/15 px-5 py-3.5 text-[14px] font-medium text-navy-900 sm:flex-none"
                >
                  <PhoneIcon className="h-4 w-4" />
                  Call
                </a>
                <a
                  href={getWhatsAppLink(contact.phone, contact.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 bg-navy-900 px-5 py-3.5 text-[14px] font-medium text-ivory-50 sm:flex-none"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
