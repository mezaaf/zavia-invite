"use client";

import * as React from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ErrorFallbackProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorFallback({
  title = "Terjadi kendala",
  description = "Maaf, kami tidak dapat memuat bagian ini saat ini. Silakan coba lagi beberapa saat.",
  onRetry,
}: ErrorFallbackProps) {
  return (
    <Card className="mx-auto my-8 max-w-lg border-destructive/30 bg-surface-container-lowest">
      <CardHeader className="space-y-2">
        <div className="flex items-center gap-2 text-destructive">
          <AlertCircle className="h-5 w-5" />
          <CardTitle className="text-2xl text-foreground">{title}</CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-on-surface-variant">
          Jika masalah terus berulang, muat ulang halaman atau hubungi tim bantuan Zavia Invite.
        </p>
      </CardContent>
      {onRetry ? (
        <CardFooter>
          <Button type="button" onClick={onRetry}>
            Coba Lagi
          </Button>
        </CardFooter>
      ) : null}
    </Card>
  );
}
