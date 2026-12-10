
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import BlogSection from "@/components/section/BlogSection";
import FAQsSection from "@/components/section/FAQsSection";
import HeroCardsSection from "@/components/section/HeroCardsSection";
import { HeroSection } from "@/components/section/HeroSection";
import ProductSection from "@/components/section/ProductSection";
import ServicesSection from "@/components/section/ServicesSection";
import StatsSection from "@/components/section/StatsSection";
import TreatmentsSection from "@/components/section/TreatmentsSection";
import { HeroBackground } from "@/components/ui/HeroBackground";

import { Treatment } from "@/lib/types";
import { client } from "@/sanity/lib/client";
import { TREATMENT_QUERY } from "@/sanity/lib/queries";
import { cacheLife } from "next/cache";

async function getTreatments() {
  "use cache";
  cacheLife("hours");
  return await client.fetch<Treatment[]>(TREATMENT_QUERY);
}
const page = async () => {
  const treatments = await getTreatments();
  return (
    <div className="relative isolate">
      <HeroBackground />
  
            <Navbar />
      <div>
        <HeroSection />
        <HeroCardsSection />
      </div>

      <TreatmentsSection treatments={treatments} />
      <ProductSection />
      <ServicesSection />
      <StatsSection />
      <FAQsSection />
      <BlogSection />


        <Footer />
    </div>
  );
};

export default page;
