import { WHY_CHOOSE_US } from '../../data/constants'
import { SectionHeading } from '../ui/SectionHeading'

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-light section-padding">
      <div className="mx-auto max-w-4xl">
        <SectionHeading label="Why Us" title="Built on Trust & Craft" />

        <ul className="grid gap-px bg-ivory-300 sm:grid-cols-2">
          {WHY_CHOOSE_US.map((item) => (
            <li
              key={item}
              className="flex items-start gap-4 bg-ivory-50 px-6 py-5 sm:px-8 sm:py-6"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
              <span className="text-[15px] leading-snug text-ink sm:text-base">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
