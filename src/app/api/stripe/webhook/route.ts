import { headers } from "next/headers";
import { NextResponse } from "next/server";
import type Stripe from "stripe";
import {
  isSubscriptionActive,
  setProfileSubscription,
  setProfileSubscriptionByCustomerId,
} from "@/lib/stripe-subscription";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";

async function resolveClerkUserId(
  subscription: Stripe.Subscription,
): Promise<string | null> {
  if (subscription.metadata?.clerk_user_id) {
    return subscription.metadata.clerk_user_id;
  }

  const stripe = getStripe();
  const customerId =
    typeof subscription.customer === "string"
      ? subscription.customer
      : subscription.customer.id;
  const customer = await stripe.customers.retrieve(customerId);

  if (customer.deleted) {
    return null;
  }

  return customer.metadata?.clerk_user_id ?? null;
}

export async function POST(req: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return new NextResponse("Missing STRIPE_WEBHOOK_SECRET", { status: 500 });
  }

  const body = await req.text();
  const signature = (await headers()).get("stripe-signature");

  if (!signature) {
    return new NextResponse("Missing stripe-signature header", { status: 400 });
  }

  const stripe = getStripe();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error) {
    console.error("Stripe webhook signature error:", error);
    return new NextResponse("Invalid signature", { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.mode !== "subscription") break;

        const clerkUserId =
          session.client_reference_id ??
          session.metadata?.clerk_user_id ??
          null;
        const customerId =
          typeof session.customer === "string"
            ? session.customer
            : session.customer?.id;

        if (!clerkUserId) break;

        await setProfileSubscription(clerkUserId, true, customerId ?? null);
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        const clerkUserId = await resolveClerkUserId(subscription);
        const active = isSubscriptionActive(subscription.status);

        if (clerkUserId) {
          await setProfileSubscription(clerkUserId, active);
        } else {
          const customerId =
            typeof subscription.customer === "string"
              ? subscription.customer
              : subscription.customer.id;
          await setProfileSubscriptionByCustomerId(customerId, active);
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const clerkUserId = await resolveClerkUserId(subscription);

        if (clerkUserId) {
          await setProfileSubscription(clerkUserId, false);
        } else {
          const customerId =
            typeof subscription.customer === "string"
              ? subscription.customer
              : subscription.customer.id;
          await setProfileSubscriptionByCustomerId(customerId, false);
        }
        break;
      }

      default:
        break;
    }
  } catch (error) {
    console.error("Stripe webhook handler error:", error);
    return new NextResponse("Webhook handler failed", { status: 500 });
  }

  return NextResponse.json({ received: true });
}
