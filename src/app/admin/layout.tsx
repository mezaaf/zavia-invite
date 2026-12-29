import { Badge } from "@/components/ui/badge";
import { requireAdminSession } from "@/features/auth/lib/session";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireAdminSession();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-outline-variant bg-primary text-primary-foreground">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-16">
          <span className="font-display text-2xl font-semibold">
            Zavia Invite
          </span>
          <Badge className="bg-primary-container text-on-primary-container">
            Admin
          </Badge>
        </div>
      </header>
      <main className="mx-auto max-w-[1280px] px-5 py-10 md:px-16">
        {children}
      </main>
    </div>
  );
}
