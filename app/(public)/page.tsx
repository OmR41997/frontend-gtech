import { PageShell } from "@/components/layout/PageShell";
import { HeroSlider } from "@/features/home/components/HeroSlider";
import { AboutSection } from "@/features/home/components/AboutSection";
import { ServicesSection } from "@/features/home/components/ServicesSection";
import { SoftwareProductsSection } from "@/features/home/components/SoftwareProductsSection";
import { SecurityProductsCarousel } from "@/features/home/components/SecurityProductsCarousel";
import { PortfolioSection } from "@/features/home/components/PortfolioSection";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";

export default function HomePage() {
  return (
    <PageShell>
      {/* 1. Hero Image Slider */}
      <HeroSlider />
      {/* 2. Short About Section */}
      <AboutSection />
      {/* 3. Services */}
      <ServicesSection />
      {/* 4. Featured Software Products */}
      <SoftwareProductsSection />
      {/* 5. Security & Hardware Products */}
      <SecurityProductsCarousel />
      {/* 6. Selected Portfolio */}
      <PortfolioSection variant="tinted" />
      {/* 7. Our Clientele — auto-sliding marquee right above Footer */}
      <ClientsStrip />
    </PageShell>
  );
}
