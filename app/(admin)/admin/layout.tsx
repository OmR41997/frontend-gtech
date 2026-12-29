import type { Metadata } from "next";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { ToastProvider } from "@/features/admin/components/ui/Toast";
import { AdminAuthProvider } from "@/features/admin/hooks/useAdminAuth";

export const instant = false;

export const metadata: Metadata = {
  title: "Admin Panel | Gtech It World",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <ToastProvider>
      <AdminAuthProvider>
        <AdminShell>{children}</AdminShell>
      </AdminAuthProvider>
    </ToastProvider>
  );
}
