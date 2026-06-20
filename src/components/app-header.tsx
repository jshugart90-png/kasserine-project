"use client";

import { OrganizationSwitcher, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { BrandMark } from "@/components/landing/brand-mark";
import { StripeRedirectButton } from "@/components/stripe-redirect-button";

type AppHeaderProps = {
  showManageBilling?: boolean;
};

export function AppHeader({ showManageBilling = false }: AppHeaderProps) {
  return (
    <header className="border-b border-[var(--line)] bg-ink/86 backdrop-blur-[10px]">
      <div className="mx-auto flex max-w-[var(--maxw)] items-center justify-between gap-4 px-7 py-4">
        <Link
          href="/coach"
          className="flex items-center gap-[11px] font-serif text-[19px] tracking-wide"
        >
          <BrandMark className="h-[22px] w-[22px] shrink-0" />
          The Kasserine Project
        </Link>
        <div className="flex items-center gap-3">
          {showManageBilling && (
            <StripeRedirectButton
              endpoint="/api/stripe/portal"
              className="font-mono text-[11px] tracking-[0.08em] text-bone/70 underline decoration-bone/30 underline-offset-2 transition-colors hover:text-bone"
            >
              Manage billing
            </StripeRedirectButton>
          )}
          <OrganizationSwitcher
            hidePersonal
            afterCreateOrganizationUrl="/coach"
            afterLeaveOrganizationUrl="/coach"
            afterSelectOrganizationUrl="/coach"
          />
          <UserButton
            appearance={{
              elements: {
                avatarBox: "h-9 w-9",
              },
            }}
          />
        </div>
      </div>
    </header>
  );
}
