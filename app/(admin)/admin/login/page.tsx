"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AdminLoginView } from "@/features/admin/components/AdminLoginView";
import { useAdminAuth } from "@/features/admin/hooks/useAdminAuth";

export default function AdminLoginPage() {
  const { isAuthenticated, loading } = useAdminAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.replace("/admin");
    }
  }, [loading, isAuthenticated, router]);

  return <AdminLoginView redirectTo="/admin" />;
}
