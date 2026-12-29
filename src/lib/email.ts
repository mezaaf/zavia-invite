import { Resend } from "resend";
import { getEnv } from "@/config/env";

export interface SendOtpEmailParams {
  email: string;
  otp: string;
  type: "sign-in" | "email-verification" | "forget-password" | "change-email";
}

function getResendClient() {
  const { RESEND_API_KEY } = getEnv();
  if (!RESEND_API_KEY) {
    return null;
  }
  return new Resend(RESEND_API_KEY);
}

export async function sendOtpEmail({
  email,
  otp,
  type,
}: SendOtpEmailParams): Promise<void> {
  const { NODE_ENV, RESEND_FROM_EMAIL } = getEnv();
  const subject =
    type === "sign-in"
      ? `Kode masuk Zavia Invite: ${otp}`
      : `Kode verifikasi Zavia Invite: ${otp}`;

  const resend = getResendClient();
  if (!resend) {
    if (NODE_ENV !== "production") {
      console.info(`[Resend dev fallback] OTP for ${email} (${type}): ${otp}`);
      return;
    }
    throw new Error("RESEND_API_KEY is required in production to send OTP emails.");
  }

  const { error } = await resend.emails.send({
    from: RESEND_FROM_EMAIL,
    to: email,
    subject,
    html: `
      <div style="font-family: Manrope, Arial, sans-serif; color: #211A1B; background: #FFF8F7; padding: 32px;">
        <div style="max-width: 480px; margin: 0 auto; background: #FFFFFF; border: 1px solid #D8C1C3; border-radius: 8px; padding: 28px;">
          <h1 style="font-family: 'Cormorant Garamond', Georgia, serif; color: #4F1122; margin: 0 0 12px;">Zavia Invite</h1>
          <p style="font-size: 14px; line-height: 1.6; margin: 0 0 16px;">Gunakan kode OTP berikut untuk masuk ke akun Anda. Kode ini berlaku selama beberapa menit.</p>
          <div style="font-family: 'Source Code Pro', monospace; font-size: 28px; font-weight: 600; letter-spacing: 6px; color: #4F1122; background: #FFF0F1; border: 1px solid #D8C1C3; border-radius: 4px; padding: 16px; text-align: center;">
            ${otp}
          </div>
          <p style="font-size: 12px; color: #534345; margin: 16px 0 0;">Jika Anda tidak meminta kode ini, abaikan email ini.</p>
        </div>
      </div>
    `,
  });

  if (error) {
    throw new Error(`Failed to send OTP email via Resend: ${error.message}`);
  }
}
