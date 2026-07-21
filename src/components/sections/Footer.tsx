import { ADDRESS, BRAND, CONTACTS, SOCIAL, getTelLink, getWhatsAppLink } from '../../data/constants'
import { BUSINESS_HOURS } from '../../utils/businessHours'
import { FacebookIcon, InstagramIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from '../icons/Icons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-navy-950 px-6 py-16 text-ivory-100/60 sm:px-10 sm:py-20 border-t border-gold-500/10">
      {/* Decorative top ambient glow */}
      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="mx-auto max-w-6xl">
        {/* Brand & Socials section */}
        <div className="flex flex-col gap-8 border-b border-ivory-100/5 pb-12 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md">
            <img
              src="/images/logo.png"
              alt={BRAND.name}
              className="h-14 w-auto transition-transform duration-300 hover:scale-105"
              width={112}
              height={56}
              loading="lazy"
            />
            <p className="mt-5 font-display text-2xl tracking-wide text-ivory-50">{BRAND.name}</p>
            <p className="mt-2 text-[14px] italic text-gold-300/80 font-medium tracking-wide">
              {BRAND.tagline}
            </p>
            <div className="mt-4 flex items-center gap-2 text-[12px] text-ivory-100/40">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
              <span>Open daily · {BUSINESS_HOURS.display}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center border border-ivory-100/10 text-ivory-100/60 transition-all duration-300 hover:border-gold-400 hover:text-gold-400 hover:bg-navy-900 active:scale-95"
              aria-label="Instagram"
            >
              <InstagramIcon className="h-4.5 w-4.5" />
            </a>
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center border border-ivory-100/10 text-ivory-100/60 transition-all duration-300 hover:border-gold-400 hover:text-gold-400 hover:bg-navy-900 active:scale-95"
              aria-label="Facebook"
            >
              <FacebookIcon className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        {/* Address & Contact grid */}
        <div className="grid gap-12 py-12 md:grid-cols-2 md:gap-16 lg:grid-cols-12">
          {/* Address column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <MapPinIcon className="h-4.5 w-4.5 text-gold-400" />
              <h4 className="text-[11px] font-semibold tracking-[0.2em] text-gold-400 uppercase">
                Showroom Address
              </h4>
            </div>
            
            <address className="mt-5 not-italic space-y-1">
              {ADDRESS.lines.map((line) => (
                <p key={line} className="text-[14px] text-ivory-100/80 leading-relaxed font-body">
                  {line}
                </p>
              ))}
            </address>

            <a
              href={ADDRESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-5 text-[12px] font-medium text-gold-400/90 hover:text-gold-300 transition-colors duration-300 group border-b border-gold-400/20 pb-0.5 hover:border-gold-300"
            >
              Locate on Google Maps
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* Contact departments column */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2">
              <PhoneIcon className="h-4.5 w-4.5 text-gold-400" />
              <h4 className="text-[11px] font-semibold tracking-[0.2em] text-gold-400 uppercase">
                Direct Contact Departments
              </h4>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {CONTACTS.map((contact) => (
                <div 
                  key={contact.id} 
                  className="group flex flex-col justify-between border border-ivory-100/5 bg-navy-900/40 p-4 transition-all duration-300 hover:border-gold-500/20 hover:bg-navy-900/80"
                >
                  <div>
                    <span className="text-[11px] font-medium tracking-wide text-gold-400/70 uppercase">
                      {contact.department}
                    </span>
                    <a 
                      href={getTelLink(contact.phone)} 
                      className="block mt-1.5 text-[15px] font-semibold text-ivory-100 transition-colors hover:text-gold-300 font-body"
                    >
                      {contact.display}
                    </a>
                  </div>
                  
                  <div className="mt-3.5 flex gap-2">
                    <a
                      href={getTelLink(contact.phone)}
                      className="flex items-center justify-center gap-1.5 bg-navy-800 hover:bg-navy-700 px-3 py-1.5 text-[11px] font-medium text-ivory-100/90 transition-all duration-300"
                      title={`Call ${contact.department}`}
                    >
                      <PhoneIcon className="h-3 w-3 text-gold-400" />
                      Call
                    </a>
                    <a
                      href={getWhatsAppLink(contact.phone, contact.whatsappMessage || '')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 bg-ivory-100 hover:bg-gold-50 px-3 py-1.5 text-[11px] font-semibold text-navy-950 transition-all duration-300"
                      title={`WhatsApp ${contact.department}`}
                    >
                      <WhatsAppIcon className="h-3 w-3 text-[#25D366]" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="border-t border-ivory-100/5 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-[12px] text-ivory-100/35 text-center sm:text-left">
            &copy; {year} {BRAND.name}. All rights reserved.
          </p>
          <div className="flex justify-center gap-5 text-[12px] text-ivory-100/30">
            <span>Premium Gold jewellery</span>
            <span>·</span>
            <span>Manek Chowk, Ahmedabad</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
