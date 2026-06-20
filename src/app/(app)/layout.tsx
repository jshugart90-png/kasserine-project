import { ensureProfile } from "@/lib/ensure-profile";
import { AppHeader } from "@/components/app-header";

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = await ensureProfile();
  const showManageBilling =
    !profile.org_id && profile.is_subscribed && !!profile.stripe_customer_id;

  return (
    <>
      <AppHeader showManageBilling={showManageBilling} />
      {children}
    </>
  );
}
