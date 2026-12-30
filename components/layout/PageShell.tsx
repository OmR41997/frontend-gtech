import type { ReactNode } from "react";
import { HeaderNav } from "@/components/layout/HeaderNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

interface PageShellProps {
  children: ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="public-dark flex min-h-screen flex-col bg-background text-text">
      <HeaderNav />
      <main className="page-enter flex-1">{children}</main>
      <SiteFooter />
      <ScrollToTop />
    </div>
  );
}
