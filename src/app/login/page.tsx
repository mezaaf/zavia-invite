import { EmailOtpForm } from "@/features/auth/components/email-otp-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5 py-12">
      <EmailOtpForm />
    </main>
  );
}
