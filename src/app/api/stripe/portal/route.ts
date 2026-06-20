import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { ensureProfile } from "@/lib/ensure-profile";
import { getAppUrl, getStripe } from "@/lib/stripe";

export async function POST() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const profile = await ensureProfile();

    if (profile.org_id) {
      return NextResponse.json(
        { error: "Organization members are billed offline." },
        { status: 400 },
      );
    }

    if (!profile.stripe_customer_id) {
      return NextResponse.json(
        { error: "No billing account found." },
        { status: 400 },
      );
    }

    const stripe = getStripe();
    const portalSession = await stripe.billingPortal.sessions.create({
      customer: profile.stripe_customer_id,
      return_url: `${getAppUrl()}/coach`,
    });

    return NextResponse.json({ url: portalSession.url });
  } catch (error) {
    console.error("Stripe portal error:", error);
    return NextResponse.json(
      { error: "Could not open billing portal." },
      { status: 500 },
    );
  }
}
