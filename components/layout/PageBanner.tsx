import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageBanner({ title, subtitle, breadcrumbs }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-secondary to-secondary-deep py-10 sm:py-12 lg:py-14">
      {/* Subtle precision grid & ambient lighting */}
      <div
        aria-hidden="true"
        className="security-grid-bg pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-56 w-56 rounded-full bg-accent/14 blur-3xl"
      />

      <div className="site-container relative z-10">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="inline-flex items-center gap-2">
                  <span className="text-slate-500" aria-hidden="true">
                    /
                  </span>
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-white"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      className="font-semibold text-accent"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <h1 className="max-w-3xl text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px]">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {subtitle}
          </p>
        ) : null}
        <div
          aria-hidden="true"
          className="mt-4 h-[3px] w-14 rounded-full bg-gradient-to-r from-accent to-primary"
        />
      </div>

      {/* Bottom hairline accent */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-[2px]">
        <span className="h-full flex-1 bg-white/10" />
        <span className="h-full w-40 bg-gradient-to-r from-primary to-accent" />
      </div>
    </section>
  );
}
