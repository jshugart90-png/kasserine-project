"use client";

import { useState } from "react";

type StripeRedirectButtonProps = {
  endpoint: "/api/stripe/checkout" | "/api/stripe/portal";
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
};

export function StripeRedirectButton({
  endpoint,
  children,
  className = "",
  disabled = false,
}: StripeRedirectButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch(endpoint, { method: "POST" });
      const data = (await res.json()) as { url?: string; error?: string };

      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Request failed");
      }

      window.location.href = data.url;
    } catch {
      setError("Something went wrong. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => void handleClick()}
        disabled={disabled || isLoading}
        className={className}
      >
        {isLoading ? "Redirecting…" : children}
      </button>
      {error && (
        <p className="mt-3 font-mono text-[13px] text-brass">{error}</p>
      )}
    </div>
  );
}
