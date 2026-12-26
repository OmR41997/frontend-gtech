"use client";

import { useEffect, useState } from "react";
import { ChevronUpIcon } from "@/components/shared/Icons";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 360);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className="fixed bottom-4 right-4 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-brand-navy/90 text-white shadow-xl backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:bottom-6 sm:right-6 sm:h-11 sm:w-11"
    >
      <ChevronUpIcon className="h-5 w-5" />
    </button>
  );
}
