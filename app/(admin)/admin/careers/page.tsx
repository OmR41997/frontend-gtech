import { Suspense } from "react";
import { CareersManager } from "@/features/admin/components/CareersManager";

export default function AdminCareersPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-text-muted">Loading careers...</div>}>
      <CareersManager />
    </Suspense>
  );
}
