"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  LuArrowRight,
  LuBriefcase,
  LuBuilding2,
  LuImages,
  LuInbox,
  LuRefreshCw,
  LuStar,
  LuUsers,
} from "react-icons/lu";
import { getApiErrorMessage } from "@/services/api-error";
import { careersService } from "../services/careers.service";
import { heroesService } from "../services/heroes.service";
import { inquiriesService } from "../services/inquiries.service";
import { settingsService } from "../services/settings.service";
import { testimonialsService } from "../services/testimonials.service";
import type {
  CareerApplicationRecord,
  InquiryRecord,
} from "../types/admin.types";
import { StatusBadge } from "./ui/StatusBadge";

interface DashboardCounts {
  heroes: number;
  careerPosts: number;
  applications: number;
  inquiries: number;
  testimonials: number;
  organizations: number;
}

const INITIAL_COUNTS: DashboardCounts = {
  heroes: 0,
  careerPosts: 0,
  applications: 0,
  inquiries: 0,
  testimonials: 0,
  organizations: 0,
};

export function AdminDashboardView() {
  const [counts, setCounts] = useState<DashboardCounts>(INITIAL_COUNTS);
  const [recentInquiries, setRecentInquiries] = useState<InquiryRecord[]>([]);
  const [recentApplications, setRecentApplications] = useState<
    CareerApplicationRecord[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [warning, setWarning] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const loadDashboard = useCallback(() => {
    setLoading(true);
    setWarning(null);
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let active = true;
    Promise.allSettled([
      heroesService.listAdmin({ limit: 1 }),
      careersService.listPostsAdmin({ limit: 1 }),
      careersService.listApplications({ limit: 5, orderBy: "desc" }),
      inquiriesService.list({ limit: 5, orderBy: "desc" }),
      testimonialsService.list({ limit: 1 }),
      settingsService.listOrganizations({ limit: 1 }),
    ]).then((results) => {
      if (!active) return;
      const errors: string[] = [];
      const nextCounts: DashboardCounts = { ...INITIAL_COUNTS };

      if (results[0].status === "fulfilled") {
        nextCounts.heroes = results[0].value.meta.total;
      } else {
        errors.push(`Heroes: ${getApiErrorMessage(results[0].reason)}`);
      }

      if (results[1].status === "fulfilled") {
        nextCounts.careerPosts = results[1].value.meta.total;
      } else {
        errors.push(`Career Posts: ${getApiErrorMessage(results[1].reason)}`);
      }

      if (results[2].status === "fulfilled") {
        nextCounts.applications = results[2].value.meta.total;
        setRecentApplications(results[2].value.data);
      } else {
        errors.push(`Applications: ${getApiErrorMessage(results[2].reason)}`);
      }

      if (results[3].status === "fulfilled") {
        nextCounts.inquiries = results[3].value.meta.total;
        setRecentInquiries(results[3].value.data);
      } else {
        errors.push(`Inquiries: ${getApiErrorMessage(results[3].reason)}`);
      }

      if (results[4].status === "fulfilled") {
        nextCounts.testimonials = results[4].value.meta.total;
      } else {
        errors.push(`Testimonials: ${getApiErrorMessage(results[4].reason)}`);
      }

      if (results[5].status === "fulfilled") {
        nextCounts.organizations = results[5].value.meta.total;
      } else {
        errors.push(`Organizations: ${getApiErrorMessage(results[5].reason)}`);
      }

      setCounts(nextCounts);
      if (errors.length > 0) {
        setWarning(
          `Some metrics could not be loaded (${errors.length} failed). ${errors[0]}`,
        );
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const cards = [
    {
      label: "Hero Slides",
      value: counts.heroes,
      href: "/admin/hero",
      icon: LuImages,
      accent: "text-primary bg-primary-tint",
    },
    {
      label: "Career Posts",
      value: counts.careerPosts,
      href: "/admin/careers",
      icon: LuBriefcase,
      accent: "text-accent bg-accent-tint",
    },
    {
      label: "Job Applications",
      value: counts.applications,
      href: "/admin/careers?tab=applications",
      icon: LuUsers,
      accent: "text-violet-700 bg-violet-50",
    },
    {
      label: "Inquiries",
      value: counts.inquiries,
      href: "/admin/inquiries",
      icon: LuInbox,
      accent: "text-emerald-700 bg-emerald-50",
    },
    {
      label: "Testimonials",
      value: counts.testimonials,
      href: "/admin/testimonials",
      icon: LuStar,
      accent: "text-amber-700 bg-amber-50",
    },
    {
      label: "Organizations",
      value: counts.organizations,
      href: "/admin/settings?tab=organization",
      icon: LuBuilding2,
      accent: "text-secondary bg-surface-alt",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-secondary">Overview</h2>
          <p className="text-sm text-text-muted">
            Live snapshot of your content, recruitment, inquiries, and settings.
          </p>
        </div>
        <button
          type="button"
          onClick={loadDashboard}
          disabled={loading}
          className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border bg-white px-3.5 py-2 text-xs font-semibold text-secondary transition-colors hover:bg-surface disabled:opacity-60"
        >
          <LuRefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {warning ? (
        <div
          role="alert"
          className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900"
        >
          {warning}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group flex items-center justify-between rounded-xl border border-border bg-white p-5 transition-all hover:border-primary/40 hover:shadow-sm"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                  {card.label}
                </p>
                <p className="mt-1.5 text-3xl font-bold tabular-nums text-secondary">
                  {loading ? "—" : card.value}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-85 transition-opacity group-hover:opacity-100">
                  Manage
                  <LuArrowRight className="h-3 w-3" />
                </span>
              </div>
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.accent}`}
              >
                <Icon className="h-6 w-6" />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="overflow-hidden rounded-xl border border-border bg-white">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h3 className="text-sm font-bold text-secondary">
              Recent Inquiries
            </h3>
            <Link
              href="/admin/inquiries"
              className="text-xs font-semibold text-primary hover:underline"
            >
              View all
            </Link>
          </div>
          {recentInquiries.length === 0 ? (
            <p className="px-5 py-8 text-center text-xs text-text-muted">
              {loading ? "Loading..." : "No inquiries received yet."}
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {recentInquiries.map((inq) => (
                <li
                  key={inq._id || inq.id}
                  className="flex items-center justify-between gap-3 px-5 py-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-secondary">
                      {inq.name}
                    </p>
                    <p className="truncate text-xs text-text-muted">
                      {inq.message}
                    </p>
                  </div>
                  <StatusBadge value={inq.status} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="overflow-hidden rounded-xl border border-border bg-white">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h3 className="text-sm font-bold text-secondary">
              Recent Job Applications
            </h3>
            <Link
              href="/admin/careers?tab=applications"
              className="text-xs font-semibold text-primary hover:underline"
            >
              View all
            </Link>
          </div>
          {recentApplications.length === 0 ? (
            <p className="px-5 py-8 text-center text-xs text-text-muted">
              {loading ? "Loading..." : "No applications submitted yet."}
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {recentApplications.map((app) => (
                <li
                  key={app._id || app.id}
                  className="flex items-center justify-between gap-3 px-5 py-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-secondary">
                      {app.name}
                    </p>
                    <p className="truncate text-xs text-text-muted">
                      {app.email} · {app.mobile}
                    </p>
                  </div>
                  <StatusBadge value={app.status} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
