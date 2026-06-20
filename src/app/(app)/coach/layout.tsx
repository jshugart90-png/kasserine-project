import { redirect } from "next/navigation";
import { ensureProfile } from "@/lib/ensure-profile";

export default async function CoachLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = await ensureProfile();

  if (!profile.org_id && !profile.is_subscribed) {
    redirect("/upgrade");
  }

  return children;
}
