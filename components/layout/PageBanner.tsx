import Image from "next/image";
import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageBanner({ title, breadcrumbs }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-16 sm:py-20">
      <Image
        src="/assets/images/bg/b1.jpg"
        alt=""
        fill
        sizes="100vw"
        preload
        aria-hidden="true"
        className="object-cover object-center"
      />
      {/* Subtle tint so the official b1.jpg texture stays clearly visible while keeping text crisp */}
      <div className="absolute inset-0 bg-black/15" aria-hidden="true" />
      <div className="site-container relative z-10 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-[42px]">
          {title}
        </h1>
        <nav aria-label="Breadcrumb" className="mt-4">
          <ol className="inline-flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-white/90 sm:text-sm">
            <li>
              <Link href="/" className="transition-colors hover:text-brand-orange">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="inline-flex items-center gap-2">
                  <span className="text-white/50" aria-hidden="true">
                    /
                  </span>
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-brand-orange"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      className="font-semibold text-brand-orange"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </section>
  );
}
