import { PageShell } from "@/components/layout/PageShell";
import { HeroSlider } from "@/features/home/components/HeroSlider";
import { AboutSection } from "@/features/home/components/AboutSection";
import { ServicesSection } from "@/features/home/components/ServicesSection";
import { SoftwareProductsSection } from "@/features/home/components/SoftwareProductsSection";
import { SecurityProductsCarousel } from "@/features/home/components/SecurityProductsCarousel";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";

export default function HomePage() {
  return (
    <PageShell>
      {/* 1. Hero Image Slider */}
      <HeroSlider />
      {/* 2. About — Complete Security & Surveillance Solutions (15+ Years of Trust) */}
      <AboutSection />
      {/* 3. Primary: Next-Gen CCTV & Smart Security Products */}
      <SecurityProductsCarousel />
      {/* 4. Secondary: Business Management Software Products */}
      <SoftwareProductsSection />
      {/* 5. Additional Capabilities: Software, Web & Digital Services */}
      <ServicesSection />
      {/* 6. Our Clientele — auto-sliding marquee right above Footer */}
      <ClientsStrip />
    </PageShell>
  );
}
