import { Suspense } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { requireAdminSession } from "@/features/auth/lib/session";

function AdminSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-10 w-48 animate-pulse rounded-[4px] bg-surface-container" />
      <Card>
        <CardHeader>
          <div className="h-6 w-40 animate-pulse rounded-[4px] bg-surface-container" />
          <div className="h-4 w-72 animate-pulse rounded-[4px] bg-surface-container" />
        </CardHeader>
      </Card>
    </div>
  );
}

async function AdminContent() {
  const session = await requireAdminSession();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-4xl font-semibold text-primary">
          Panel Admin
        </h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          Akses khusus admin untuk katalog Template, harga Package, Order, dan override slug.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Siap dikembangkan</CardTitle>
          <CardDescription>
            Proteksi role admin aktif melalui plugin admin Better Auth.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-on-surface-variant">
            Masuk sebagai admin:{" "}
            <span className="font-mono text-xs">{session.user.email}</span>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminContent />
    </Suspense>
  );
}
