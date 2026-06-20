"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NavAuthLinks } from "./auth-ctas";
import { BrandMark } from "./brand-mark";

const navLinks = [
  { href: "#origin", label: "Origin" },
  { href: "#method", label: "Method" },
  { href: "#privacy", label: "Privacy" },
  { href: "#pricing", label: "Pricing" },
] as const;

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 right-0 left-0 z-50 flex items-center justify-between border-b px-7 py-[18px] transition-[background,border-color] duration-400 ${
        scrolled
          ? "border-[var(--line)] bg-ink/86 backdrop-blur-[10px]"
          : "border-transparent bg-transparent"
      }`}
    >
      <Link href="#top" className="flex items-center gap-[11px] font-serif text-[19px] tracking-wide">
        <BrandMark className="h-[22px] w-[22px] shrink-0" />
        The Kasserine Project
      </Link>
      <div className="flex items-center gap-[30px]">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="max-[760px]:hidden text-sm text-bone/72 transition-colors hover:text-bone"
          >
            {link.label}
          </Link>
        ))}
        <NavAuthLinks />
      </div>
    </nav>
  );
}
