import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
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
        subtitle="Organizations and businesses that have partnered with Gtech IT World."
        breadcrumbs={[{ label: "Our Clientele" }]}
      />

      <section className="bg-surface py-10 sm:py-12 lg:py-16">
        <div className="site-container">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.id}
                className="card-clean flex aspect-[5/3] items-center justify-center p-4"
              >
                <Image
                  src={client.image}
                  alt={client.name}
                  width={200}
                  height={120}
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
