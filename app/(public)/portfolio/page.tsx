import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { PortfolioSection } from "@/features/home/components/PortfolioSection";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `Portfolio | ${SITE_INFO.name}`,
  description:
    "Explore websites, portals, and digital solutions delivered by Gtech It World for clients across industries.",
};

export default function PortfolioPage() {
  return (
    <PageShell>
      <PageBanner
        title="Our Portfolio"
        subtitle="Websites and web portals completed for businesses, industrial suppliers, and educational institutions."
        breadcrumbs={[{ label: "Portfolio" }]}
      />
      <PortfolioSection variant="tinted" showHeading={false} />
    </PageShell>
  );
}
