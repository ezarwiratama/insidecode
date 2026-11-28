import { InquiryIntentProvider } from "@/components/inquiry/InquiryIntent";
import { FloatingWhatsApp } from "@/components/motion/FloatingWhatsApp";
import { Navbar } from "@/components/motion/Navbar";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { InquirySection } from "@/components/sections/InquirySection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StatStripSection } from "@/components/sections/StatStripSection";
import { TrustStripSection } from "@/components/sections/TrustStripSection";
import { WhyWebsiteSection } from "@/components/sections/WhyWebsiteSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { WorksSection } from "@/components/sections/WorksSection";
import { getProjects, getServices } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [projects, services] = await Promise.all([
    getProjects(),
    getServices(),
  ]);

  return (
    <>
      <Navbar />
      <main id="konten">
        <HeroSection />
        <StatStripSection />
        <ManifestoSection />
        <WhyWebsiteSection />
        <ServicesSection />
        <ComparisonSection />
        <WorksSection projects={projects} />
        <TrustStripSection />
        <WorkflowSection />
        <InquiryIntentProvider>
          <PricingSection packages={services} />
          <FaqSection />
          <InquirySection packages={services} />
        </InquiryIntentProvider>
      </main>
      <FooterSection />
      <FloatingWhatsApp />
    </>
  );
}
