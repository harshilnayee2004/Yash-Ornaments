import { BRAND } from '../../data/constants'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  return (
    <section id="about" className="section-dark section-padding">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center">
        <SectionHeading
          dark
          label="About Us"
          title={`${BRAND.name}`}
          subtitle="A trusted name in Ahmedabad's jewellery quarter, serving buyers and businesses with integrity."
        />

        <div className="border-l border-gold-500/30 pl-6 sm:pl-8">
          <p className="text-[15px] leading-[1.8] text-ivory-100/75 sm:text-base">
            {BRAND.name} is dedicated to delivering premium gold jewellery solutions with a
            commitment to quality, trust, craftsmanship, and customer satisfaction. Combining
            traditional values with modern excellence, we serve customers and businesses with
            professionalism and reliability.
          </p>
          <p className="mt-6 font-display text-lg italic text-gold-300 sm:text-xl">
            &ldquo;{BRAND.altTagline}&rdquo;
          </p>
        </div>
      </div>
    </section>
  )
}
