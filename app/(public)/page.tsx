import { PageShell } from "@/components/layout/PageShell";
import { HeroSlider } from "@/features/home/components/HeroSlider";
import { TrustHighlightsStrip } from "@/features/home/components/TrustHighlightsStrip";
import { AboutSection } from "@/features/home/components/AboutSection";
import { SecurityProductsCarousel } from "@/features/home/components/SecurityProductsCarousel";
import { ServicesSection } from "@/features/home/components/ServicesSection";
import { SoftwareProductsSection } from "@/features/home/components/SoftwareProductsSection";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";

export default function HomePage() {
  return (
    <PageShell>
      {/* 1. Hero Banner — Live Backend Security Slide */}
      <HeroSlider />
      {/* 2. 4-Column Trust Highlights Strip */}
      <TrustHighlightsStrip />
      {/* 3. About Gtech IT World — Security & Surveillance Focus */}
      <AboutSection />
      {/* 4. Primary: Our Security Products (6-Card Row) */}
      <SecurityProductsCarousel />
      {/* 5. Security Consultation CTA Band */}
      <SoftwareProductsSection />
      {/* 6. Compact Secondary Strip: Additional Software & IT Services */}
      <ServicesSection />
      {/* 7. Our Clientele (rendered when client logos are available from API) */}
      <ClientsStrip />
    </PageShell>
  );
}
