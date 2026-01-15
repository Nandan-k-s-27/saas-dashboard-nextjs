import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  HeroSection,
  LogoCloudSection,
  FeaturesSection,
  PricingSection,
  TestimonialsSection,
  CTASection,
} from '@/components/landing';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B0F19]">
      <Navbar />
      <main>
        <HeroSection />
        <LogoCloudSection />
        <FeaturesSection />
        <TestimonialsSection />
        <PricingSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
