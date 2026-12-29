"use client";

import { useEffect, useState } from "react";
import { ChevronUpIcon } from "@/components/shared/Icons";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 420);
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
      className="fixed right-5 bottom-20 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-secondary text-white shadow-lg transition-all hover:bg-primary hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:right-6 sm:bottom-20"
    >
      <ChevronUpIcon className="h-5 w-5" />
    </button>
  );
}
