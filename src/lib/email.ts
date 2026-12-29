import { Resend } from "resend";

export interface SendOtpEmailParams {
  email: string;
  otp: string;
  type: "sign-in" | "email-verification" | "forget-password" | "change-email";
}

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new Resend(apiKey);
}

export async function sendOtpEmail({
  email,
  otp,
  type,
}: SendOtpEmailParams): Promise<void> {
  const from =
    process.env.RESEND_FROM_EMAIL ?? "Zavia Invite <no-reply@zaviainvite.id>";
  const subject =
    type === "sign-in"
      ? `Kode masuk Zavia Invite: ${otp}`
      : `Kode verifikasi Zavia Invite: ${otp}`;

  const resend = getResendClient();
  if (!resend) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[Resend dev fallback] OTP for ${email} (${type}): ${otp}`);
      return;
    }
    throw new Error("RESEND_API_KEY is required in production to send OTP emails.");
  }

  await resend.emails.send({
    from,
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
}
