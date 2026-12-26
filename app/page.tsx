import { PageShell } from "@/components/layout/PageShell";
import { HeroSlider } from "@/features/home/components/HeroSlider";
import { VisionMissionStrip } from "@/features/home/components/VisionMissionStrip";
import { AboutSection } from "@/features/home/components/AboutSection";
import { ServicesSection } from "@/features/home/components/ServicesSection";
import { SecurityProductsCarousel } from "@/features/home/components/SecurityProductsCarousel";
import { PortfolioSection } from "@/features/home/components/PortfolioSection";
import { TestimonialsSection } from "@/features/home/components/TestimonialsSection";
import { SoftwareProductsSection } from "@/features/home/components/SoftwareProductsSection";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";

export default function HomePage() {
  return (
    <PageShell>
      <HeroSlider />
      <VisionMissionStrip />
      <AboutSection />
      <ServicesSection />
      <SecurityProductsCarousel />
      <PortfolioSection />
      <TestimonialsSection />
      <SoftwareProductsSection />
      <ClientsStrip />
    </PageShell>
  );
}
