import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Manrope,
  Pinyon_Script,
  Source_Code_Pro,
} from "next/font/google";
import { Toaster } from "@/components/ui/toast";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-code-pro",
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pinyon-script",
});

export const metadata: Metadata = {
  title: "Zavia Invite — Undangan Digital Pernikahan",
  description:
    "Platform self-service undangan digital pernikahan yang editorial, hangat, dan siap dibagikan lewat WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${cormorantGaramond.variable} ${manrope.variable} ${sourceCodePro.variable} ${pinyonScript.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
