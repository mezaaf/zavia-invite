import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AdminPage() {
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
            Manajemen katalog, harga, dan pesanan akan ditambahkan pada issue #12.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
