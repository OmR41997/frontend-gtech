import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CLIENT_LOGOS } from "@/constants/home";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `Our Clientele | ${SITE_INFO.name}`,
  description:
    "Organizations, brands, and partners who trust Gtech It World for software, web, and security solutions.",
};

export default function ClientsPage() {
  return (
    <PageShell>
      <PageBanner
        title="Our Clientele"
        breadcrumbs={[{ label: "Our Clientele" }]}
      />

      <section className="bg-surface-silver py-16">
        <div className="site-container">
          <ScrollReveal variant="up">
            <SectionHeading
              prefix="Our Valuable"
              highlight="Clients"
              description="Our quality and service have helped us build sustaining and rewarding relationships with our esteemed clientele. Some of our partners include:"
            />
          </ScrollReveal>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
            {CLIENT_LOGOS.map((client, index) => (
              <ScrollReveal
                key={client.id}
                variant="up"
                delay={(index % 5) * 50}
              >
                <div className="flex aspect-[5/3] items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/30 hover:shadow-md">
                <Image
                  src={client.image}
                  alt={client.name}
                  width={200}
                  height={120}
                  className="h-full w-full object-contain"
                />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <ClientsStrip />
    </PageShell>
  );
}
