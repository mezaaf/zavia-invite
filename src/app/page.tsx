import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ADMIN_FEE_IDR, PACKAGE_LIST } from "@/config/packages";

function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-outline-variant bg-surface">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-16">
          <Link
            href="/"
            className="font-display text-2xl font-bold tracking-tight text-primary"
          >
            Zavia Invite
          </Link>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/login" />}
            >
              Masuk
            </Button>
            <Button
              size="sm"
              nativeButton={false}
              render={<Link href="/dashboard" />}
            >
              Dashboard
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-5 md:px-16">
        <section className="border-b border-outline-variant py-16 md:py-24">
          <div className="max-w-2xl space-y-6">
            <Badge variant="secondary">Undangan Digital Pernikahan</Badge>
            <h1 className="font-display text-[34px] font-bold leading-[40px] tracking-[-0.25px] text-primary md:text-[56px] md:leading-[62px] md:tracking-[-0.5px]">
              Undangan pernikahan digital yang hangat, rapi, dan siap dibagikan.
            </h1>
            <p className="text-base leading-[26px] text-on-surface-variant">
              Pilih Template editorial buatan tim Zavia, susun seluruh detail acara secara
              terstruktur dengan pratinjau langsung, lalu tayangkan setelah sekali bayar.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link href="/login" />}
              >
                Mulai Gratis
                <ArrowUpRight />
              </Button>
              <Button
                variant="outline"
                size="lg"
                nativeButton={false}
                render={<Link href="#paket" />}
              >
                Lihat Package
              </Button>
            </div>
          </div>
        </section>

        <section id="paket" className="py-16 md:py-24">
          <div className="mb-10 max-w-xl space-y-2">
            <h2 className="font-display text-[26px] font-semibold leading-[32px] text-primary md:text-[38px] md:leading-[44px]">
              Pilihan Package sekali bayar
            </h2>
            <p className="text-sm text-on-surface-variant">
              Setiap transaksi Order dikenakan Admin Fee tetap{" "}
              <span className="font-mono font-medium text-foreground">
                {formatRupiah(ADMIN_FEE_IDR)}
              </span>
              .
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PACKAGE_LIST.map((pkg) => (
              <Card key={pkg.code} className="flex flex-col justify-between">
                <CardHeader className="space-y-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-3xl text-primary">
                      {pkg.name}
                    </CardTitle>
                    {pkg.code === "exclusive" ? (
                      <Badge variant="tertiary">Lengkap</Badge>
                    ) : null}
                  </div>
                  <p className="font-mono text-xl font-semibold text-foreground">
                    {formatRupiah(pkg.priceIdr)}
                  </p>
                  <CardDescription>
                    Active Period {pkg.activePeriodMonths} bulan sejak acara terakhir.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-on-surface-variant">
                  <p>• Galeri maksimal {pkg.entitlements.galleryPhotosMax} foto</p>
                  <p>
                    •{" "}
                    {pkg.entitlements.personalizedLinksMax === null
                      ? "Personalized Link tanpa batas"
                      : pkg.entitlements.personalizedLinksMax === 0
                        ? "Tautan generik saja"
                        : `Maksimal ${pkg.entitlements.personalizedLinksMax} Personalized Link`}
                  </p>
                  <p>
                    • {pkg.entitlements.digitalEnvelope ? "Termasuk Digital Envelope & Wishes" : "Termasuk RSVP & jadwal tanpa batas"}
                  </p>
                  {pkg.entitlements.bilingualTranslation ? (
                    <p>• Live Streaming & Bilingual Translation (ID ↔ EN)</p>
                  ) : null}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
