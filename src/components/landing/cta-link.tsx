import Link from "next/link";

type ButtonVariant = "primary" | "ghost";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brass text-ink font-medium hover:bg-brass-bright hover:-translate-y-px border-transparent",
  ghost: "border-[var(--line)] text-bone hover:border-bone bg-transparent",
};

type CtaLinkProps = {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
};

export function CtaLink({
  href,
  variant = "primary",
  className = "",
  children,
}: CtaLinkProps) {
  return (
    <Link
      href={href}
      prefetch={href.startsWith("#") ? false : true}
      className={`relative z-10 inline-block cursor-pointer rounded-sm border px-[26px] py-[14px] font-mono text-[13px] tracking-[0.08em] transition-all ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
