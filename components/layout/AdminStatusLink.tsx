"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheckIcon } from "@/components/shared/Icons";
import { API_BASE_URL } from "@/services/api-client";

export function AdminStatusLink() {
  const [connected, setConnected] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4000);

    fetch(API_BASE_URL, {
      method: "GET",
      signal: controller.signal,
      cache: "no-store",
    })
      .then((res) => {
        if (active) setConnected(res.ok);
      })
      .catch(() => {
        if (active) setConnected(false);
      })
      .finally(() => {
        window.clearTimeout(timer);
      });

    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const iconColor =
    connected === false
      ? "text-accent"
      : connected === true
        ? "text-primary"
        : "text-slate-400";

  const pillBorder =
    connected === false
      ? "border-accent/35 hover:border-accent/70 hover:bg-accent/10"
      : connected === true
        ? "border-primary/35 hover:border-primary/70 hover:bg-primary/10"
        : "border-white/12 hover:border-white/25 hover:bg-white/10";

  const statusTitle =
    connected === false
      ? "Admin Login (Backend disconnected)"
      : connected === true
        ? "Admin Login (Backend connected)"
        : "Admin Login (Checking backend status...)";

  return (
    <Link
      href="/admin"
      title={statusTitle}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-white/[0.04] px-3 py-1 font-medium text-slate-200 transition-colors duration-300 hover:text-white ${pillBorder}`}
    >
      <ShieldCheckIcon
        className={`h-3.5 w-3.5 transition-colors duration-300 ${iconColor}`}
      />
      <span>Admin Login</span>
    </Link>
  );
}
