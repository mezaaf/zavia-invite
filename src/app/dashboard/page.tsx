import { Suspense } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { requireCustomerSession } from "@/features/auth/lib/session";

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-10 w-64 animate-pulse rounded-[4px] bg-surface-container" />
      <Card>
        <CardHeader>
          <div className="h-6 w-40 animate-pulse rounded-[4px] bg-surface-container" />
          <div className="h-4 w-72 animate-pulse rounded-[4px] bg-surface-container" />
        </CardHeader>
        <CardContent>
          <div className="h-4 w-56 animate-pulse rounded-[4px] bg-surface-container" />
        </CardContent>
      </Card>
    </div>
  );
}

async function DashboardContent() {
  const session = await requireCustomerSession();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-display text-4xl font-semibold text-primary">
            Selamat datang, {session.user.name || session.user.email}
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Kelola Invitation pernikahan, Guest List, dan Package Anda di satu tempat.
          </p>
        </div>
        <Badge variant="secondary">Akun aktif</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Invitation Anda</CardTitle>
          <CardDescription>
            Belum ada Invitation yang dibuat. Mulai dari memilih Template di langkah berikutnya.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="font-mono text-xs text-on-surface-variant">
            Masuk sebagai: {session.user.email}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
