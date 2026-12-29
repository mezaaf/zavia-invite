"use client";

import { useEffect } from "react";
import { ErrorFallback } from "@/components/error-fallback";
import { toast } from "@/components/ui/toast";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Route error:", error);
    toast.add({
      title: "Gagal memuat halaman",
      description: "Silakan coba beberapa saat lagi.",
      type: "error",
    });
  }, [error]);

  return <ErrorFallback onRetry={reset} />;
}
