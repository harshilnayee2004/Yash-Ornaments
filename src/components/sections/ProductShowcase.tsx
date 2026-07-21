import { useEffect, useRef, useState } from 'react'
import { PRODUCTS } from '../../data/products'

export function ProductShowcase() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (sectionRef.current) {
            observer.unobserve(sectionRef.current)
          }
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <section id="craftsmanship" className="section-dark section-padding overflow-hidden">
      <div 
        ref={sectionRef}
        className={`mx-auto max-w-6xl transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="mb-10 flex items-end justify-between gap-6 sm:mb-12">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-gold-400 uppercase">
              Our Work
            </p>
            <h2 className="mt-2 font-display text-3xl text-ivory-50 sm:text-4xl">
              Fine Gold Craftsmanship
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm leading-relaxed text-ivory-100/55 sm:block">
            Handcrafted pieces trusted by families and jewellers across Gujarat.
          </p>
        </div>

        <div className="hide-scrollbar -mx-5 flex gap-3.5 overflow-x-auto px-5 pb-1 sm:-mx-0 sm:grid sm:grid-cols-4 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {PRODUCTS.map((product, i) => (
            <figure
              key={product.id}
              className={`m-0 shrink-0 sm:shrink transition-all duration-700 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${i === 0 ? 'w-[68vw] sm:w-auto' : 'w-[52vw] sm:w-auto'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="image-mat group overflow-hidden bg-ivory-50 border border-ivory-100/5 transition-all duration-500 hover:border-gold-500/30 hover:shadow-[0_12px_30px_rgba(184,150,46,0.15)]">
                <div className="aspect-[3/4] overflow-hidden bg-ivory-100 sm:aspect-[4/5]">
                  <img
                    src={product.src}
                    alt={product.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading={i < 3 ? 'eager' : 'lazy'}
                  />
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
