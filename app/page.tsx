import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/sections/HeroSection";
import { WhyChooseSection } from "@/sections/WhyChooseSection";
import { PlatformOverviewSection } from "@/sections/PlatformOverviewSection";
import { KeyFeaturesSection } from "@/sections/KeyFeaturesSection";
import { InteractiveLearningSection } from "@/sections/InteractiveLearningSection";
import { HowItImprovesSection } from "@/sections/HowItImprovesSection";
import { KeyBenefitsSection } from "@/sections/KeyBenefitsSection";
import { HowItWorksSection } from "@/sections/HowItWorksSection";
import { BeforeAfterSection } from "@/sections/BeforeAfterSection";
import { TrustSection } from "@/sections/TrustSection";
import { CtaSection } from "@/sections/CtaSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <WhyChooseSection />
        <PlatformOverviewSection />
        <KeyFeaturesSection />
        <InteractiveLearningSection />
        <HowItImprovesSection />
        <KeyBenefitsSection />
        <HowItWorksSection />
        <BeforeAfterSection />
        <TrustSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
