"use client";

import { useEffect } from "react";
import { toast } from "@/components/ui/toast";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global app error:", error);
    toast.add({
      title: "Terjadi kesalahan aplikasi",
      description: "Silakan muat ulang atau coba kembali.",
      type: "error",
    });
  }, [error]);

  return (
    <html lang="id">
      <body className="flex min-h-screen items-center justify-center bg-[#fff8f7] px-5 font-sans text-[#211a1b]">
        <div className="w-full max-w-md rounded-[8px] border border-[#d8c1c3] bg-white p-6">
          <h1 className="text-2xl font-semibold text-[#4f1122]">
            Terjadi kesalahan
          </h1>
          <p className="mt-2 text-sm text-[#534345]">
            Aplikasi mengalami kendala tak terduga. Silakan coba lagi.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-4 inline-flex h-10 items-center rounded-[4px] bg-[#4f1122] px-4 text-sm font-bold text-white"
          >
            Coba Lagi
          </button>
        </div>
      </body>
    </html>
  );
}
