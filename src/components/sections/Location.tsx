import {
  ADDRESS,
  PRIMARY_PHONE,
  getTelLink,
  getWhatsAppLink,
} from '../../data/constants'
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from '../icons/Icons'
import { SectionHeading } from '../ui/SectionHeading'

const locationMessage =
  'Hello Yash Ornaments, I would like to visit your showroom. Please share directions.'

export function Location() {
  return (
    <section id="location" className="section-dark section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          dark
          label="Showroom"
          title="Visit Manek Chowk"
          subtitle="In the heart of Ahmedabad's historic gold market."
        />

        <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
          <div className="image-mat lg:col-span-3">
            <iframe
              title="Yash Ornaments Location"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS.full)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              className="h-56 w-full border-0 sm:h-72 lg:h-full lg:min-h-[340px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="flex flex-col justify-between lg:col-span-2">
            <address className="not-italic">
              {ADDRESS.lines.map((line) => (
                <p key={line} className="text-[15px] leading-relaxed text-ivory-100/70">
                  {line}
                </p>
              ))}
            </address>

            <div className="mt-8 flex flex-col gap-2.5">
              <a
                href={ADDRESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-ivory-100/20 py-4 text-[14px] font-medium text-ivory-50"
              >
                <MapPinIcon className="h-4 w-4" />
                Open in Google Maps
              </a>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={getTelLink(PRIMARY_PHONE)}
                  className="flex items-center justify-center gap-2 border border-ivory-100/20 py-4 text-[14px] text-ivory-50"
                >
                  <PhoneIcon className="h-4 w-4" />
                  Call
                </a>
                <a
                  href={getWhatsAppLink(PRIMARY_PHONE, locationMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-ivory-50 py-4 text-[14px] font-medium text-navy-900"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
