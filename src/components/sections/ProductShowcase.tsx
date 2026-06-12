import { PRODUCTS } from '../../data/products'

export function ProductShowcase() {
  return (
    <section id="craftsmanship" className="section-dark section-padding overflow-hidden">
      <div className="mx-auto max-w-6xl">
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
              className={`m-0 shrink-0 sm:shrink ${i === 0 ? 'w-[68vw] sm:w-auto' : 'w-[52vw] sm:w-auto'}`}
            >
              <div className="image-mat">
                <div className="aspect-[3/4] overflow-hidden bg-ivory-100 sm:aspect-[4/5]">
                  <img
                    src={product.src}
                    alt={product.alt}
                    className="h-full w-full object-cover"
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
