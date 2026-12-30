"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDownIcon,
  CloseIcon,
  ExternalLinkIcon,
  MenuIcon,
} from "@/components/shared/Icons";
import { SITE_INFO } from "@/constants/site";
import { useAdminAuth } from "../hooks/useAdminAuth";
import { AdminLoginView } from "./AdminLoginView";
import {
  BriefcaseIcon,
  BuildingIcon,
  DashboardIcon,
  InboxIcon,
  LogOutIcon,
  PackageIcon,
  PanelLeftIcon,
  SettingsIcon,
  SlidesIcon,
  StarIcon,
} from "./ui/AdminIcons";

interface NavEntry {
  label: string;
  href: string;
  icon: typeof DashboardIcon;
  exact?: boolean;
}

interface NavSection {
  heading?: string;
  items: NavEntry[];
}

const ADMIN_SECTIONS: NavSection[] = [
  {
    items: [
      { label: "Dashboard", href: "/admin", icon: DashboardIcon, exact: true },
    ],
  },
  {
    heading: "Content Management",
    items: [
      { label: "Hero Slides", href: "/admin/hero", icon: SlidesIcon },
      { label: "Products", href: "/admin/products", icon: PackageIcon },
      { label: "Clients", href: "/admin/clients", icon: BuildingIcon },
      { label: "Testimonials", href: "/admin/testimonials", icon: StarIcon },
    ],
  },
  {
    heading: "Recruitment Management",
    items: [
      { label: "Careers", href: "/admin/careers", icon: BriefcaseIcon },
    ],
  },
  {
    heading: "Lead Management",
    items: [
      { label: "Inquiries", href: "/admin/inquiries", icon: InboxIcon },
    ],
  },
];

const SETTINGS_CHILDREN: NavEntry[] = [
  {
    label: "Organization",
    href: "/admin/settings?tab=organization",
    icon: BuildingIcon,
  },
];

const ALL_NAV_ITEMS: NavEntry[] = [
  ...ADMIN_SECTIONS.flatMap((section) => section.items),
  { label: "Settings", href: "/admin/settings", icon: SettingsIcon },
];

const SMOOTH_EASE = "duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]";

function getUserDisplayName(
  user: {
    name?: string;
    email: string;
    party?: { displayName?: string };
  } | null,
): string {
  return user?.name || user?.party?.displayName || user?.email || "Admin";
}

function getUserRoleLabel(
  user: {
    role?: string | { name?: string; rolecode?: string };
    roles?: Array<{ name?: string; rolecode?: string }>;
  } | null,
): string {
  if (!user) return "Administrator";
  const raw =
    typeof user.role === "string"
      ? user.role
      : user.role?.name ||
        user.role?.rolecode ||
        user.roles?.[0]?.name ||
        user.roles?.[0]?.rolecode ||
        "Administrator";
  return raw.replace(/-/g, " ");
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, isAuthenticated, logout } = useAdminAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const isSettingsRoute =
    pathname === "/admin/settings" || pathname.startsWith("/admin/settings/");
  const [settingsExpanded, setSettingsExpanded] = useState(isSettingsRoute);
  const [prevIsSettingsRoute, setPrevIsSettingsRoute] = useState(isSettingsRoute);

  if (isSettingsRoute !== prevIsSettingsRoute) {
    setPrevIsSettingsRoute(isSettingsRoute);
    if (isSettingsRoute) {
      setSettingsExpanded(true);
    }
  }

  const isLoginRoute = pathname === "/admin/login";

  if (isLoginRoute) {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-primary border-t-transparent" />
          <p className="text-sm font-medium text-text-muted">
            Loading admin workspace...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLoginView redirectTo={pathname || "/admin"} />;
  }

  function isActive(item: NavEntry): boolean {
    const baseHref = item.href.split("?")[0];
    if (item.exact) return pathname === baseHref;
    return pathname === baseHref || pathname.startsWith(`${baseHref}/`);
  }

  const activeNav = ALL_NAV_ITEMS.find(isActive);
  const headerTitle = isSettingsRoute
    ? "Organization Settings"
    : (activeNav?.label ?? "Admin Panel");

  async function handleLogout() {
    await logout();
    router.replace("/admin/login");
  }

  const sidebarContent = (isMobileDrawer: boolean) => {
    const collapsed = isMobileDrawer ? false : sidebarCollapsed;
    const submenuOpen = !collapsed && settingsExpanded;

    return (
      <div className="flex h-full flex-col overflow-hidden bg-secondary text-slate-200 select-none">
        {/* Brand Header with smooth logo crossfade */}
        <div className="relative flex h-16 shrink-0 items-center justify-center border-b border-white/10 bg-secondary-deep/50 px-4 lg:h-20">
          <Link
            href="/admin"
            onClick={() => setSidebarOpen(false)}
            aria-label={`${SITE_INFO.name} Admin Panel`}
            title={collapsed ? SITE_INFO.name : undefined}
            className="relative flex h-11 w-full items-center justify-center overflow-hidden transition-opacity hover:opacity-90"
          >
            {/* Full Logo */}
            <span
              className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] ${SMOOTH_EASE} ${
                collapsed
                  ? "pointer-events-none scale-90 opacity-0"
                  : "scale-100 opacity-100"
              }`}
            >
              <Image
                src={SITE_INFO.logoFooterPath}
                alt={SITE_INFO.name}
                width={350}
                height={80}
                preload
                className="h-auto w-[184px] max-w-full object-contain"
              />
            </span>

            {/* Compact Favicon Mark */}
            <span
              className={`absolute flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-white/15 transition-[opacity,transform] ${SMOOTH_EASE} ${
                collapsed
                  ? "scale-100 opacity-100"
                  : "pointer-events-none scale-75 opacity-0"
              }`}
            >
              <Image
                src={SITE_INFO.faviconPath}
                alt=""
                width={32}
                height={32}
                preload
                className="h-full w-full object-contain"
              />
            </span>
          </Link>

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="absolute right-3 cursor-pointer rounded-md p-1.5 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          ) : null}
        </div>

        {/* Navigation Sections */}
        <nav
          aria-label="Admin navigation"
          className="sidebar-scroll flex-1 space-y-4 overflow-x-hidden overflow-y-auto px-3 py-5"
        >
          {ADMIN_SECTIONS.map((section, idx) => (
            <div key={section.heading ?? `section-${idx}`} className="space-y-1">
              {section.heading ? (
                <div
                  className={`grid transition-[grid-template-rows,opacity] ${SMOOTH_EASE} ${
                    collapsed
                      ? "grid-rows-[0fr] opacity-0"
                      : "grid-rows-[1fr] opacity-100"
                  }`}
                >
                  <p className="overflow-hidden whitespace-nowrap px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400/80">
                    {section.heading}
                  </p>
                </div>
              ) : null}

              {section.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    title={collapsed ? item.label : undefined}
                    className={`group flex h-10 items-center overflow-hidden rounded-lg px-3.5 text-sm font-medium transition-colors duration-200 ${
                      active
                        ? "bg-primary text-white shadow-xs"
                        : "text-slate-300 hover:bg-white/8 hover:text-white"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:scale-105" />
                    <span
                      className={`overflow-hidden whitespace-nowrap transition-[opacity,max-width,margin] ${SMOOTH_EASE} ${
                        collapsed
                          ? "ml-0 max-w-0 opacity-0"
                          : "ml-3 max-w-[180px] opacity-100"
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          ))}

          {/* Collapsible Settings Group */}
          <div className="space-y-1 border-t border-white/10 pt-4">
            <button
              type="button"
              aria-expanded={submenuOpen}
              title={collapsed ? "Settings" : undefined}
              onClick={() => {
                if (collapsed) {
                  setSidebarCollapsed(false);
                  setSettingsExpanded(true);
                } else {
                  setSettingsExpanded((prev) => !prev);
                }
              }}
              className={`flex h-10 w-full cursor-pointer items-center overflow-hidden rounded-lg px-3.5 text-sm font-medium transition-colors duration-200 ${
                isSettingsRoute
                  ? collapsed
                    ? "bg-primary text-white shadow-xs"
                    : "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/8 hover:text-white"
              }`}
            >
              <SettingsIcon className="h-[18px] w-[18px] shrink-0" />
              <span
                className={`flex flex-1 items-center justify-between overflow-hidden whitespace-nowrap transition-[opacity,max-width,margin] ${SMOOTH_EASE} ${
                  collapsed
                    ? "ml-0 max-w-0 opacity-0"
                    : "ml-3 max-w-[180px] opacity-100"
                }`}
              >
                <span>Settings</span>
                <ChevronDownIcon
                  className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${SMOOTH_EASE} ${
                    settingsExpanded ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>

            {/* Smooth CSS grid-row accordion for Organization */}
            <div
              className={`grid transition-[grid-template-rows,opacity] ${SMOOTH_EASE} ${
                submenuOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="mt-1 ml-5 space-y-1 border-l border-white/10 pl-3 pt-0.5">
                  {SETTINGS_CHILDREN.map((child) => {
                    const ChildIcon = child.icon;
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        tabIndex={submenuOpen ? 0 : -1}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-medium transition-colors duration-200 ${
                          isSettingsRoute
                            ? "bg-primary text-white shadow-xs"
                            : "text-slate-300 hover:bg-white/8 hover:text-white"
                        }`}
                      >
                        <ChildIcon className="h-3.5 w-3.5 shrink-0" />
                        <span>{child.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Footer: Single-Row User Card + Icon-Only Live Website Button */}
        <div className="shrink-0 space-y-2 overflow-hidden border-t border-white/10 p-3">
          <div
            className={`flex items-center rounded-xl border border-white/10 bg-white/5 transition-[padding,gap,background-color] ${SMOOTH_EASE} ${
              collapsed ? "justify-center p-1.5" : "gap-2.5 px-2.5 py-2"
            }`}
          >
            <div
              title={
                collapsed
                  ? `${getUserDisplayName(user)} (${getUserRoleLabel(user)})`
                  : undefined
              }
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-white uppercase shadow-xs"
            >
              {getUserDisplayName(user).slice(0, 1)}
            </div>

            <div
              className={`min-w-0 flex-1 overflow-hidden whitespace-nowrap transition-[opacity,max-width] ${SMOOTH_EASE} ${
                collapsed ? "max-w-0 opacity-0" : "max-w-[140px] opacity-100"
              }`}
            >
              <p
                title={getUserDisplayName(user)}
                className="truncate text-xs font-semibold text-white"
              >
                {getUserDisplayName(user)}
              </p>
              <p className="truncate text-[11px] capitalize text-slate-400">
                {getUserRoleLabel(user)}
              </p>
            </div>

            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              title="View Live Website"
              aria-label="View Live Website"
              className={`flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-[opacity,width,height,border-color,background-color,color] ${SMOOTH_EASE} hover:border-primary/60 hover:bg-primary hover:text-white ${
                collapsed
                  ? "pointer-events-none h-0 w-0 border-0 opacity-0"
                  : "h-8 w-8 opacity-100"
              }`}
            >
              <ExternalLinkIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Icon-only Live Website button when collapsed (smooth reveal) */}
          <div
            className={`grid transition-[grid-template-rows,opacity] ${SMOOTH_EASE} ${
              collapsed
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="flex justify-center overflow-hidden">
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={collapsed ? 0 : -1}
                title="View Live Website"
                aria-label="View Live Website"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-primary/60 hover:bg-primary hover:text-white"
              >
                <ExternalLinkIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            title={collapsed ? "Sign Out" : undefined}
            aria-label="Sign Out"
            className="flex h-9 w-full cursor-pointer items-center overflow-hidden rounded-lg px-3.5 text-xs font-medium text-rose-300 transition-colors duration-200 hover:bg-rose-500/15 hover:text-rose-200"
          >
            <LogOutIcon className="h-4 w-4 shrink-0" />
            <span
              className={`overflow-hidden whitespace-nowrap transition-[opacity,max-width,margin] ${SMOOTH_EASE} ${
                collapsed
                  ? "ml-0 max-w-0 opacity-0"
                  : "ml-2.5 max-w-[140px] opacity-100"
              }`}
            >
              Sign Out
            </span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-surface">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden shrink-0 transition-[width] ${SMOOTH_EASE} will-change-[width] lg:fixed lg:inset-y-0 lg:left-0 lg:block ${
          sidebarCollapsed ? "w-[72px]" : "w-64"
        }`}
      >
        {sidebarContent(false)}
      </aside>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 flex transition-opacity duration-250 lg:hidden ${
          sidebarOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!sidebarOpen}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSidebarOpen(false);
        }}
      >
        <div className="fixed inset-0 bg-secondary-deep/60 backdrop-blur-[1px]" />
        <aside
          className={`relative z-10 w-64 max-w-[82vw] shadow-xl transition-transform ${SMOOTH_EASE} ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {sidebarContent(true)}
        </aside>
      </div>

      {/* Main Content Area */}
      <div
        className={`flex min-w-0 flex-1 flex-col transition-[padding] ${SMOOTH_EASE} will-change-[padding] ${
          sidebarCollapsed ? "lg:pl-[72px]" : "lg:pl-64"
        }`}
      >
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-white/95 px-4 backdrop-blur-xs sm:px-6 lg:h-20 lg:px-8">
          <div className="flex items-center gap-3">
            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="cursor-pointer rounded-lg border border-border bg-white p-2 text-secondary transition-colors hover:bg-surface lg:hidden"
            >
              <MenuIcon className="h-5 w-5" />
            </button>

            {/* Desktop collapse / expand toggle */}
            <button
              type="button"
              onClick={() => setSidebarCollapsed((prev) => !prev)}
              aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden cursor-pointer items-center justify-center rounded-lg border border-border bg-white p-2 text-text-muted shadow-2xs transition-all duration-200 hover:border-primary/40 hover:bg-surface hover:text-secondary active:scale-95 lg:flex"
            >
              <PanelLeftIcon className="h-4.5 w-4.5" />
            </button>

            <h1 className="text-base font-bold text-secondary sm:text-lg">
              {headerTitle}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-text-muted sm:inline-block">
              {user?.email}
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
