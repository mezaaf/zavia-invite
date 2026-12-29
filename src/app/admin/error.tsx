"use client";

import { useEffect } from "react";
import { ErrorFallback } from "@/components/error-fallback";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Admin error:", error);
  }, [error]);

  return (
    <ErrorFallback
      title="Panel Admin gagal dimuat"
      description="Kami mengalami kendala saat memuat data panel admin."
      onRetry={reset}
    />
  );
}
