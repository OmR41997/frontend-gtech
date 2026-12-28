"use client";

import type { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: "up" | "left" | "right" | "fade";
  delay?: number;
  className?: string;
}

/**
 * Lightweight wrapper retained for API compatibility across pages.
 * Renders content visibly at opacity 1 by default so cards, headings,
 * and product listings are never hidden on SSR, crawlers, or fast scrolls.
 */
export function ScrollReveal({
  children,
  className = "",
}: ScrollRevealProps) {
  return <div className={className}>{children}</div>;
}
