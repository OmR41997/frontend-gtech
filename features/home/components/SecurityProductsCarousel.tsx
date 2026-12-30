"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { productsService } from "@/features/admin/services/products.service";
import type { ProductRecord } from "@/features/admin/types/admin.types";
import { ProductImage } from "@/features/products/components/ProductImage";
import { ArrowRightIcon } from "@/components/shared/Icons";

interface SecurityCardItem {
  id: string;
  name: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  href: string;
}

const DEFAULT_SECURITY_CARDS: SecurityCardItem[] = [
  {
    id: "cctv",
    name: "CCTV Cameras",
    subtitle: "Indoor & Outdoor Cameras",
    imageUrl: "/assets/images/team/cctv.jpg",
    imageAlt: "CCTV dome camera",
    href: "/products/cctv",
  },
  {
    id: "ip-camera",
    name: "IP Cameras",
    subtitle: "High-Resolution IP Surveillance",
    imageUrl: "/assets/images/team/ip-camera.jpg",
    imageAlt: "IP bullet surveillance camera",
    href: "/products/ip-camera",
  },
  {
    id: "dvr",
    name: "DVR / NVR",
    subtitle: "Recording & Management",
    imageUrl: "/assets/images/team/dvr.jpg",
    imageAlt: "HD DVR and NVR video recorder",
    href: "/products/dvr",
  },
  {
    id: "biometric",
    name: "Biometric Devices",
    subtitle: "Time & Attendance, Access Control",
    imageUrl: "/assets/images/team/biometric.jpg",
    imageAlt: "Biometric attendance and access control devices",
    href: "/products/biometric-machine",
  },
  {
    id: "video-door-phone",
    name: "Video Door Phone",
    subtitle: "Secure & Smart Entry",
    imageUrl: "/assets/images/team/video-phone.jpg",
    imageAlt: "Video door phone intercom kit",
    href: "/products/video-door-phone",
  },
  {
    id: "power-supply",
    name: "Power Supply",
    subtitle: "Reliable Power for CCTV",
    imageUrl: "/assets/images/team/power-suppply.jpg",
    imageAlt: "CCTV power supply unit",
    href: "/products/power-supply",
  },
];

function mapProductToCard(product: ProductRecord): SecurityCardItem {
  return {
    id: product._id || product.id,
    name: product.name,
    subtitle: product.subCategory || product.summary || "Security Hardware",
    imageUrl: product.imageUrl,
    imageAlt: product.imageAlt || product.name,
    href: `/products/${product.slug}`,
  };
}

export function SecurityProductsCarousel() {
  const [cards, setCards] = useState<SecurityCardItem[]>(DEFAULT_SECURITY_CARDS);

  useEffect(() => {
    let active = true;
    productsService
      .listPublic({
        category: "hardware",
        limit: 12,
        sortBy: "order",
        orderBy: "asc",
      })
      .then((res) => {
        if (!active || !res.data.length) return;
        const featured = res.data.filter((item) => item.isFeatured);
        const others = res.data.filter((item) => !item.isFeatured);
        const ordered = [...featured, ...others].slice(0, 6);
        setCards(ordered.map(mapProductToCard));
      })
      .catch(() => {
        // Keep curated 6 security product cards if API is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="security-products"
      className="bg-[#061526] pb-12 pt-4 sm:pb-14 lg:pb-16"
    >
      <div className="site-container">
        {/* Section Heading Row */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] text-white sm:text-[26px]">
            <span
              aria-hidden="true"
              className="inline-block h-[3px] w-10 rounded-full bg-accent"
            />
            Our Security Products
          </h2>

          <Link
            href="/products#hardware"
            className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-accent transition-colors hover:text-accent-hover"
          >
            View All Products
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 6-Column Dark Navy Product Row */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {cards.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0b1f36] shadow-[0_6px_18px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/65 hover:bg-[#102946]"
            >
              {/* Soft Studio Image Well so white-backed hardware photos sit cleanly */}
              <div className="preserve-light relative m-2 mb-0 aspect-[4/3] overflow-hidden rounded-lg bg-[#edf0f4] p-2.5">
                <ProductImage
                  src={card.imageUrl}
                  alt={card.imageAlt}
                  width={260}
                  height={195}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-3">
                <h3 className="line-clamp-1 text-[13.5px] leading-snug font-bold text-white transition-colors group-hover:text-[#5cb0ff]">
                  {card.name}
                </h3>
                <p className="mt-0.5 line-clamp-1 text-[11px] leading-snug text-slate-400">
                  {card.subtitle}
                </p>
                <div className="mt-auto flex justify-end pt-2">
                  <ArrowRightIcon className="h-3.5 w-3.5 text-accent transition-transform duration-200 group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
