import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { ensureProfile } from "@/lib/ensure-profile";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { orgRole, orgId } = await auth();

  if (orgRole !== "org:admin" || !orgId) {
    redirect("/coach");
  }

  await ensureProfile();

  return children;
}
