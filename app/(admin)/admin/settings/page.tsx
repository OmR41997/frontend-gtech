import { Suspense } from "react";
import { SettingsManager } from "@/features/admin/components/SettingsManager";

export default function AdminSettingsPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-text-muted">Loading settings...</div>}>
      <SettingsManager />
    </Suspense>
  );
}
