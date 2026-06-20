import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { StripeRedirectButton } from "@/components/stripe-redirect-button";
import { ensureProfile } from "@/lib/ensure-profile";

export default async function UpgradePage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }

  const profile = await ensureProfile();
  const params = await searchParams;

  if (profile.org_id) {
    redirect("/coach");
  }

  if (profile.is_subscribed) {
    redirect("/coach");
  }

  return (
    <main className="mx-auto flex min-h-[calc(100dvh-65px)] max-w-lg flex-col justify-center px-7 py-16">
      <p className="font-mono text-xs tracking-[0.22em] text-brass uppercase">
        Individual plan
      </p>
      <h1 className="mt-4 font-serif text-3xl font-medium text-bone">
        Subscribe to start coaching
      </h1>
      <p className="mt-4 text-bone/70">
        The individual plan is $30 per month. Organization members are billed
        separately and do not need a personal subscription.
      </p>

      {params.checkout === "canceled" && (
        <p className="mt-6 font-mono text-[13px] text-bone/55">
          Checkout was canceled. You can try again when you are ready.
        </p>
      )}

      <div className="mt-10">
        <StripeRedirectButton
          endpoint="/api/stripe/checkout"
          className="w-full rounded-sm border border-brass bg-brass px-6 py-3.5 font-mono text-[13px] tracking-[0.08em] text-ink transition-colors hover:bg-brass-bright disabled:cursor-not-allowed disabled:opacity-50"
        >
          Subscribe — $30 / month
        </StripeRedirectButton>
      </div>

      <p className="mt-6 font-mono text-[11px] tracking-[0.06em] text-bone/40">
        Month-to-month · cancel anytime from billing settings
      </p>
    </main>
  );
}
