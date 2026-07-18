import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import DemoCalculadora from "@/components/DemoCalculadora";
import Story from "@/components/Story";
import Benefits from "@/components/Benefits";
import Features from "@/components/Features";
import CarouselSection from "@/components/CarouselSection";
import Bonuses from "@/components/Bonuses";
import FinalCta from "@/components/FinalCta";
import FAQ from "@/components/FAQ";
import Closing from "@/components/Closing";
import Footer from "@/components/Footer";
import StickyMobileCta from "@/components/StickyMobileCta";

export default function LandingPage() {
  return (
    <main className="min-h-screen font-sans">
      <Hero />
      <TrustStrip />
      <DemoCalculadora />
      <Story />
      <Benefits />
      <Features />
      <CarouselSection />
      <Bonuses />
      <FinalCta />
      <FAQ />
      <Closing />
      <Footer />
      <StickyMobileCta />
    </main>
  );
}
