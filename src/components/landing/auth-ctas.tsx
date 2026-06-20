"use client";

import { Show } from "@clerk/nextjs";
import Link from "next/link";
import { CtaLink } from "./cta-link";

type RequestAccessCtaProps = {
  variant?: "primary" | "ghost";
  className?: string;
  children?: React.ReactNode;
};

export function RequestAccessCta({
  variant = "primary",
  className = "",
  children = "Request access",
}: RequestAccessCtaProps) {
  return (
    <>
      <Show when="signed-out">
        <CtaLink href="/sign-up" variant={variant} className={className}>
          {children}
        </CtaLink>
      </Show>
      <Show when="signed-in">
        <CtaLink href="/coach" variant={variant} className={className}>
          Go to coach
        </CtaLink>
      </Show>
    </>
  );
}

export function NavAuthLinks() {
  return (
    <>
      <Show when="signed-out">
        <Link
          href="/sign-in"
          className="max-[760px]:hidden text-sm text-bone/72 transition-colors hover:text-bone"
        >
          Sign in
        </Link>
        <Link
          href="/sign-up"
          className="font-mono text-[12.5px] tracking-[0.08em] border border-brass px-4 py-[9px] text-brass rounded-sm transition-all hover:bg-brass hover:text-ink"
        >
          Request access
        </Link>
      </Show>
      <Show when="signed-in">
        <Link
          href="/coach"
          className="font-mono text-[12.5px] tracking-[0.08em] border border-brass px-4 py-[9px] text-brass rounded-sm transition-all hover:bg-brass hover:text-ink"
        >
          Go to coach
        </Link>
      </Show>
    </>
  );
}
