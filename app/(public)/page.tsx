import { PageShell } from "@/components/layout/PageShell";
import { HeroSlider } from "@/features/home/components/HeroSlider";
import { TrustHighlightsStrip } from "@/features/home/components/TrustHighlightsStrip";
import { SecurityProductsCarousel } from "@/features/home/components/SecurityProductsCarousel";
import { SoftwareProductsSection } from "@/features/home/components/SoftwareProductsSection";
import { CtaBanner } from "@/features/home/components/CtaBanner";

export default function HomePage() {
  return (
    <PageShell>
      {/* 1. Full-bleed Hero Banner */}
      <HeroSlider />
      {/* 2. 4-Column Trust Highlights Strip */}
      <TrustHighlightsStrip />
      {/* 3. Our Products (6-Card Security Grid) */}
      <SecurityProductsCarousel />
      {/* 4. IT & Software Solutions Feature Card */}
      <SoftwareProductsSection />
      {/* 5. Bottom CTA Banner */}
      <CtaBanner />
    </PageShell>
  );
}
