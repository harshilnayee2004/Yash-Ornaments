import { FloatingButtons } from './components/FloatingButtons'
import { About } from './components/sections/About'
import { Footer } from './components/sections/Footer'
import { Hero } from './components/sections/Hero'
import { Location } from './components/sections/Location'
import { ProductShowcase } from './components/sections/ProductShowcase'
import { QuickContact } from './components/sections/QuickContact'
import { SocialMedia } from './components/sections/SocialMedia'
import { WhyChooseUs } from './components/sections/WhyChooseUs'

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <ProductShowcase />
        <QuickContact />
        <About />
        <WhyChooseUs />
        <Location />
        <SocialMedia />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  )
}
