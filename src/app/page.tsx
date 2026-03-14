import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { ProblemSection } from '@/components/ProblemSection'
import { SolutionSection } from '@/components/SolutionSection'
import { ProductPreview } from '@/components/ProductPreview'
import { ScienceSection } from '@/components/ScienceSection'
import { FeatureGrid } from '@/components/FeatureGrid'
import { TestimonialsSection } from '@/components/TestimonialsSection'
import { PricingSection } from '@/components/PricingSection'
import { FinalCTA } from '@/components/FinalCTA'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <ProductPreview />
        <ScienceSection />
        <FeatureGrid />
        <TestimonialsSection />
        <PricingSection />
        <FinalCTA />
        <Footer />
      </main>
    </>
  )
}
