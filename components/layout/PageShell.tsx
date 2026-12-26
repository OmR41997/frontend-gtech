import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeaderNav } from "@/components/layout/HeaderNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

interface PageShellProps {
  children: ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      {/* Rendered as a direct child of the full-page wrapper so sticky stays pinned past <header> */}
      <HeaderNav />
      <main className="page-enter flex-1">{children}</main>
      <SiteFooter />
      <ScrollToTop />
    </div>
  );
}
