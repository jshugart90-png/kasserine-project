import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { ensureProfile } from "@/lib/ensure-profile";
import { getAppUrl, getStripe, getStripePriceId } from "@/lib/stripe";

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

    if (profile.is_subscribed) {
      return NextResponse.json({ url: `${getAppUrl()}/coach` });
    }

    const stripe = getStripe();
    const appUrl = getAppUrl();

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer: profile.stripe_customer_id ?? undefined,
      customer_email: profile.stripe_customer_id ? undefined : profile.email ?? undefined,
      client_reference_id: userId,
      metadata: {
        clerk_user_id: userId,
      },
      line_items: [
        {
          price: getStripePriceId(),
          quantity: 1,
        },
      ],
      success_url: `${appUrl}/coach?checkout=success`,
      cancel_url: `${appUrl}/upgrade?checkout=canceled`,
      subscription_data: {
        metadata: {
          clerk_user_id: userId,
        },
      },
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Could not create checkout session." },
        { status: 500 },
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json(
      { error: "Could not start checkout." },
      { status: 500 },
    );
  }
}
