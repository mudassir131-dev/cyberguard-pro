import { Hero } from "@/components/landing/Hero";
import { FeaturesGrid } from "@/components/landing/FeaturesGrid";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { LiveCounters } from "@/components/landing/LiveCounters";
import { PricingSection } from "@/components/landing/PricingSection";
import { LandingFooter } from "@/components/landing/LandingFooter";

export default function LandingPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <FeaturesGrid />
      <HowItWorks />
      <LiveCounters />
      <PricingSection />
      <LandingFooter />
    </main>
  );
}
