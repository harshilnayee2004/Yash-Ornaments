import { ADDRESS, BRAND, CONTACTS, SOCIAL } from '../../data/constants'
import { BUSINESS_HOURS } from '../../utils/businessHours'
import { FacebookIcon, InstagramIcon } from '../icons/Icons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 px-5 py-14 text-ivory-100/70 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 border-b border-ivory-100/10 pb-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <img
              src="/images/logo.png"
              alt={BRAND.name}
              className="h-14 w-auto"
              width={112}
              height={56}
              loading="lazy"
            />
            <p className="mt-4 font-display text-xl text-ivory-50">{BRAND.name}</p>
            <p className="mt-1 text-sm italic text-gold-300/80">{BRAND.tagline}</p>
            <p className="mt-3 text-[13px] text-ivory-100/45">
              Open daily · {BUSINESS_HOURS.display}
            </p>
          </div>

          <div className="flex gap-3">
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center border border-ivory-100/15 text-ivory-100/70"
              aria-label="Instagram"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center border border-ivory-100/15 text-ivory-100/70"
              aria-label="Facebook"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid gap-10 py-10 sm:grid-cols-2">
          <div>
            <h4 className="text-[11px] font-medium tracking-[0.2em] text-gold-400 uppercase">
              Address
            </h4>
            <address className="mt-4 not-italic">
              {ADDRESS.lines.map((line) => (
                <p key={line} className="text-[14px] leading-relaxed">
                  {line}
                </p>
              ))}
            </address>
          </div>
          <div>
            <h4 className="text-[11px] font-medium tracking-[0.2em] text-gold-400 uppercase">
              Contact
            </h4>
            <ul className="mt-4 space-y-3">
              {CONTACTS.map((contact) => (
                <li key={contact.id} className="text-[14px]">
                  <span className="text-ivory-100/45">{contact.department}</span>
                  <br />
                  <a href={`tel:+${contact.phone}`} className="text-ivory-50">
                    {contact.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="border-t border-ivory-100/10 pt-8 text-center text-[12px] text-ivory-100/35 sm:text-left">
          &copy; {year} {BRAND.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
