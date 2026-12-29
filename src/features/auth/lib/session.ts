import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export const getServerSession = cache(async () => {
  return auth.api.getSession({
    headers: await headers(),
  });
});

export async function requireCustomerSession() {
  const session = await getServerSession();
  if (!session) {
    redirect("/login");
  }
  return session;
}

export async function requireAdminSession() {
  const session = await requireCustomerSession();
  const roles = (session.user.role ?? "")
    .split(",")
    .map((r) => r.trim());
  if (!roles.includes("admin")) {
    redirect("/dashboard");
  }
  return session;
}
