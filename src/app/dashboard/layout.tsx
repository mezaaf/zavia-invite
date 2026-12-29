import { requireCustomerSession } from "@/features/auth/lib/session";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireCustomerSession();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-outline-variant bg-surface-container-lowest">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-16">
          <span className="font-display text-2xl font-semibold text-primary">
            Zavia Invite
          </span>
          <span className="text-xs font-bold tracking-[0.4px] text-on-surface-variant">
            Dashboard
          </span>
        </div>
      </header>
      <main className="mx-auto max-w-[1280px] px-5 py-10 md:px-16">
        {children}
      </main>
    </div>
  );
}
