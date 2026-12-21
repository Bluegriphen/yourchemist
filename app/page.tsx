
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import BlogSection from "@/components/section/BlogSection";
import FAQsSection from "@/components/section/FAQsSection";
import HeroCardsSection from "@/components/section/HeroCardsSection";
import { HeroSection } from "@/components/section/HeroSection";
import ProductSection from "@/components/section/ProductSection";
import ServicesSection from "@/components/section/ServicesSection";
import StatsSection from "@/components/section/StatsSection";
import TreatmentsData from "@/components/section/TreatmentsData";
import { HeroBackground } from "@/components/ui/HeroBackground";
import { Suspense } from "react";

function TreatmentsFallback() {
  return (
    <section className="mt-[100px] flex w-full justify-center" aria-busy="true">
      <div className="container-page flex w-full max-w-[1320px] flex-col gap-6 px-4">
        <div className="h-24 max-w-[872px] animate-pulse rounded-card bg-gray-100" />
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="h-[539px] animate-pulse rounded-card bg-gray-100 lg:col-span-2" />
          <div className="h-[539px] animate-pulse rounded-card bg-gray-100" />
        </div>
      </div>
    </section>
  );
}

function SectionFallback({ className = "h-72" }: { className?: string }) {
  return (
    <section className="flex w-full justify-center px-4 py-10" aria-busy="true">
      <div className={`w-full max-w-[1320px] animate-pulse rounded-card bg-gray-100 ${className}`} />
    </section>
  );
}

const page = async () => {
  return (
    <div className="relative isolate">
      <HeroBackground />
  
            <Navbar />
      <div>
        <HeroSection />
        <HeroCardsSection />
      </div>

      <Suspense fallback={<TreatmentsFallback />}>
        <TreatmentsData />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[420px]" />}>
        <ProductSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[360px]" />}>
        <ServicesSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-56" />}>
        <StatsSection />
      </Suspense>
      <Suspense fallback={<SectionFallback className="h-[420px]" />}>
        <FAQsSection />
      </Suspense>
      <BlogSection />
        <Footer />
    </div>
  );
};

export default page;
