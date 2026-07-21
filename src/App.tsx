import { FloatingButtons } from './components/FloatingButtons'
import { About } from './components/sections/About'
import { Footer } from './components/sections/Footer'
import { Hero } from './components/sections/Hero'
import { Location } from './components/sections/Location'
import { ProductShowcase } from './components/sections/ProductShowcase'
import { QuickContact } from './components/sections/QuickContact'
import { WhyChooseUs } from './components/sections/WhyChooseUs'

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <QuickContact />
        <WhyChooseUs />
        <ProductShowcase />
        <About />
        <Location />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  )
}
