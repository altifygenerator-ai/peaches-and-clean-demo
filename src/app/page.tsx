import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import ServicesSection from "@/components/ServicesSection";
import RecentWorkSection from "@/components/RecentWorkSection";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import ReferralSection from "@/components/ReferralSection";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <ServicesSection />
        <RecentWorkSection />
        <BeforeAfterSection />
        <ReferralSection />
        <ServiceAreaSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}