import {
  BRAND,
  PRIMARY_PHONE,
  getTelLink,
  getWhatsAppLink,
} from '../../data/constants'
import { HERO_IMAGE } from '../../data/products'
import { SiteHeader } from '../SiteHeader'
import { PhoneIcon, WhatsAppIcon } from '../icons/Icons'

const whatsappMessage =
  'Hello Yash Ornaments, I would like to inquire about your premium gold jewellery.'

export function Hero() {
  return (
    <section id="home" className="relative bg-ivory-50">
      <SiteHeader />

      {/* Editorial hero image */}
      <div className="relative mx-4 mt-4 overflow-hidden sm:mx-8 sm:mt-5">
        <div className="relative aspect-[4/5] max-h-[62vh] w-full sm:aspect-[16/10] sm:max-h-[520px]">
          <img
            src={HERO_IMAGE}
            alt="Yash Ornaments premium gold jewellery"
            className="h-full w-full object-cover object-center"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/75 via-navy-900/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <p className="text-[11px] font-medium tracking-[0.22em] text-gold-300 uppercase">
              {BRAND.tagline}
            </p>
            <h1 className="mt-2 max-w-md font-display text-[1.75rem] leading-[1.15] text-ivory-50 sm:text-4xl lg:text-5xl">
              {BRAND.headline}
            </h1>
          </div>
        </div>
      </div>

      {/* Content panel */}
      <div className="relative -mt-1 px-5 pb-10 sm:px-8 sm:pb-14">
        <div className="border border-ivory-300 bg-ivory-50 px-6 py-8 shadow-[0_20px_60px_rgba(10,26,47,0.06)] sm:px-10 sm:py-10">
          <div className="gold-line mb-5" />
          <p className="max-w-md text-[15px] leading-relaxed text-ink-muted sm:text-base">
            {BRAND.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a
              href={getWhatsAppLink(PRIMARY_PHONE, whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2.5 bg-navy-900 px-6 py-4 text-[15px] font-medium tracking-wide text-ivory-50 active:scale-[0.99] sm:py-[18px]"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
              Enquire on WhatsApp
            </a>
            <a
              href={getTelLink(PRIMARY_PHONE)}
              className="flex items-center justify-center gap-2 border border-navy-900/20 px-6 py-4 text-[15px] font-medium text-navy-900 active:scale-[0.99] sm:min-w-[160px]"
            >
              <PhoneIcon className="h-4 w-4" />
              Call Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
