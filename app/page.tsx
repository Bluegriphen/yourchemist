
import Navbar from '@/components/layout/Navbar'
import BlogSection from '@/components/section/BlogSection'
import FAQsSection from '@/components/section/FAQsSection'
import HeroCardsSection from '@/components/section/HeroCardsSection'
import { HeroSection } from '@/components/section/HeroSection'
import ProductSection from '@/components/section/ProductSection'
import ServicesSection from '@/components/section/ServicesSection'
import StatsSection from '@/components/section/StatsSection'
import TreatmentsSection from '@/components/section/TreatmentsSection'
import { HeroBackground } from '@/components/ui/HeroBackground'

const page = () => {
  return (
    <div>

      {/* <Navbar/> */}
     <div className="relative isolate overflow-hidden">
      <HeroBackground />
      <Navbar/>
      <HeroSection />
    </div>
     

      <TreatmentsSection/>
    <ProductSection/>
      <ServicesSection/>
      <StatsSection/>
      <FAQsSection/>
      <BlogSection/>
      
      
    </div>
  )
}

export default page