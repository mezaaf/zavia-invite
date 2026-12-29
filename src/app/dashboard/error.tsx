"use client";

import { useEffect } from "react";
import { ErrorFallback } from "@/components/error-fallback";
import { toast } from "@/components/ui/toast";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Dashboard error:", error);
    toast.add({
      title: "Gagal memuat dashboard",
      description: "Periksa koneksi Anda lalu coba lagi.",
      type: "error",
    });
  }, [error]);

  return (
    <ErrorFallback
      title="Dashboard gagal dimuat"
      description="Kami mengalami kendala saat memuat data Invitation Anda."
      onRetry={reset}
    />
  );
}
