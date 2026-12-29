"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/features/auth/lib/auth-client";

export function EmailOtpForm() {
  const router = useRouter();
  const [step, setStep] = React.useState<"email" | "otp">("email");
  const [email, setEmail] = React.useState("");
  const [otp, setOtp] = React.useState("");
  const [isPending, setIsPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSendOtp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsPending(true);

    try {
      const result = await authClient.emailOtp.sendVerificationOtp({
        email: email.trim(),
        type: "sign-in",
      });
      if (result.error) {
        const message = result.error.message ?? "Gagal mengirim kode OTP.";
        setError(message);
        toast.add({
          title: "Gagal mengirim OTP",
          description: message,
          type: "error",
        });
        return;
      }
      toast.add({
        title: "Kode OTP terkirim",
        description: `Periksa kotak masuk ${email.trim()}.`,
        type: "success",
      });
      setStep("otp");
    } catch {
      const message = "Terjadi kesalahan saat mengirim kode OTP.";
      setError(message);
      toast.add({
        title: "Gagal mengirim OTP",
        description: message,
        type: "error",
      });
    } finally {
      setIsPending(false);
    }
  }

  async function handleVerifyOtp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsPending(true);

    try {
      const result = await authClient.signIn.emailOtp({
        email: email.trim(),
        otp: otp.trim(),
      });
      if (result.error) {
        const message =
          result.error.message ?? "Kode OTP tidak valid atau kedaluwarsa.";
        setError(message);
        toast.add({
          title: "Verifikasi gagal",
          description: message,
          type: "error",
        });
        return;
      }
      toast.add({
        title: "Berhasil masuk",
        description: "Mengarahkan ke dashboard Anda...",
        type: "success",
      });
      router.push("/dashboard");
      router.refresh();
    } catch {
      const message = "Terjadi kesalahan saat memverifikasi kode OTP.";
      setError(message);
      toast.add({
        title: "Verifikasi gagal",
        description: message,
        type: "error",
      });
    } finally {
      setIsPending(false);
    }
  }

  const errorBanner = error ? (
    <p className="rounded-[4px] bg-error-container px-3 py-2 text-xs text-on-error-container">
      {error}
    </p>
  ) : null;

  return (
    <Card className="w-full max-w-md border-outline-variant bg-surface-container-lowest">
      <CardHeader className="space-y-2">
        <CardTitle className="text-3xl text-primary">
          {step === "email" ? "Masuk ke Zavia Invite" : "Verifikasi kode OTP"}
        </CardTitle>
        <CardDescription className="text-sm text-on-surface-variant">
          {step === "email"
            ? "Masukkan email Anda. Kami akan mengirimkan kode sekali pakai untuk masuk tanpa kata sandi."
            : `Kami telah mengirim kode 6 digit ke ${email}.`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {step === "email" ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="nama@email.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {errorBanner}
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Mengirim kode..." : "Kirim Kode OTP"}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="otp">Kode OTP</Label>
              <Input
                id="otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="123456"
                required
                maxLength={6}
                className="font-mono text-center text-lg tracking-[0.35em]"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>
            {errorBanner}
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Memverifikasi..." : "Masuk ke Dashboard"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => {
                setStep("email");
                setOtp("");
                setError(null);
              }}
            >
              Ganti email
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
