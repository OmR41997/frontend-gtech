import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { SITE_INFO } from "@/constants/site";
import { ProductsCatalogClient } from "@/features/products/components/ProductsCatalogClient";

export const metadata: Metadata = {
  title: `Our Products | ${SITE_INFO.name}`,
  description:
    "Browse ready-to-deploy business software suites and security & IT hardware products from Gtech It World.",
};

export default function ProductsPage() {
  return (
    <PageShell>
      <PageBanner
        title="Our Products"
        subtitle="Ready-to-deploy business software suites and security hardware lines."
        breadcrumbs={[{ label: "Our Products" }]}
      />
      <ProductsCatalogClient />
    </PageShell>
  );
}
