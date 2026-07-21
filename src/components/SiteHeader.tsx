import { BRAND, PRIMARY_PHONE, SOCIAL, getTelLink, getWhatsAppLink } from '../data/constants'
import { BUSINESS_HOURS, isBusinessOpen } from '../utils/businessHours'
import { PhoneIcon, WhatsAppIcon, InstagramIcon, FacebookIcon } from './icons/Icons'

const whatsappMessage = 'Hello Yash Ornaments, I would like to inquire about your gold jewellery.'

export function SiteHeader() {
  const open = isBusinessOpen()

  return (
    <header className="bg-navy-900 text-ivory-50">
      <div className="h-0.5 bg-gold-500/60" />

      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-8 sm:py-5">
        {/* Brand row */}
        <div className="flex items-center gap-3.5">
          <img
            src="/images/logo.png"
            alt=""
            className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14"
            width={56}
            height={56}
            fetchPriority="high"
          />
          <div className="min-w-0 flex-1">
            <p className="font-display text-[1.35rem] leading-none text-ivory-50 sm:text-2xl">
              {BRAND.name}
            </p>
            <p className="mt-1.5 text-[10px] font-medium tracking-[0.18em] text-gold-400 uppercase sm:text-[11px]">
              Premium Gold Jewellery · Manek Chowk, Ahmedabad
            </p>
          </div>
        </div>

        {/* Info + actions row */}
        <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-ivory-100/10 pt-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-navy-800/60 px-3.5 py-1.5 text-[12px] text-ivory-100/85">
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${open ? 'bg-emerald-400' : 'bg-gold-400'}`}
            />
            {open ? 'Open now' : 'Closed'} · {BUSINESS_HOURS.display}
          </div>

          <span className="hidden h-3 w-px bg-ivory-100/15 sm:block" aria-hidden="true" />

          <p className="hidden text-[12px] italic text-gold-300/80 sm:block">{BRAND.tagline}</p>

          <div className="ml-auto flex items-center gap-2">
            <a
              href={getTelLink(PRIMARY_PHONE)}
              className="flex h-9 w-9 items-center justify-center border border-ivory-100/15 text-ivory-100/80 transition-all duration-300 hover:border-gold-400 hover:text-gold-400 hover:bg-navy-800/40 active:scale-95"
              aria-label="Call Yash Ornaments"
            >
              <PhoneIcon className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center border border-ivory-100/15 text-ivory-100/80 transition-all duration-300 hover:border-gold-400 hover:text-gold-400 hover:bg-navy-800/40 active:scale-95"
              aria-label="Follow Yash Ornaments on Instagram"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center border border-ivory-100/15 text-ivory-100/80 transition-all duration-300 hover:border-gold-400 hover:text-gold-400 hover:bg-navy-800/40 active:scale-95"
              aria-label="Follow Yash Ornaments on Facebook"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={getWhatsAppLink(PRIMARY_PHONE, whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 items-center gap-1.5 bg-ivory-50 px-3.5 text-[12px] font-semibold text-navy-900 transition-all duration-300 hover:bg-gold-400 hover:text-navy-950 active:scale-95"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
