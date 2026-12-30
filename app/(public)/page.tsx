import { PageShell } from "@/components/layout/PageShell";
import { HeroSlider } from "@/features/home/components/HeroSlider";
import { OfferingsSection } from "@/features/home/components/OfferingsSection";
import { SecurityProductsCarousel } from "@/features/home/components/SecurityProductsCarousel";
import { TrustHighlightsStrip } from "@/features/home/components/TrustHighlightsStrip";
import { AboutSection } from "@/features/home/components/AboutSection";

export default function HomePage() {
  return (
    <PageShell>
      {/* 1. Light Wavy Hero Banner */}
      <HeroSlider />
      {/* 2. Our Offerings — Complete Technology Solutions (2 Split Gradient Cards) */}
      <OfferingsSection />
      {/* 3. Popular Security Products (6-Card White Grid) */}
      <SecurityProductsCarousel />
      {/* 4. Stats Highlight Wave Strip */}
      <TrustHighlightsStrip />
      {/* 5. About Gtech IT World */}
      <AboutSection />
    </PageShell>
  );
}
