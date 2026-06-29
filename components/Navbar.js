"use client";

import Link from "next/link";
import { siteConfig, navLinks } from "@/lib/content";
import SearchBar from "@/components/SearchBar";

export default function Navbar({ variant = "default" }) {
  const isHero = variant === "hero";
  const isPurple = variant === "purple" || variant === "listing";

  return (
    <header
      className={`z-50 ${isHero ? "absolute top-0 left-0 right-0" : "sticky top-0"}`}
      style={{
        background: isHero ? "transparent" : isPurple ? "var(--purple)" : "white",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <img src="/logo.png" alt="" width={36} height={36} className="rounded-full" />
            <span
              className="font-bold text-lg"
              style={{ color: isHero || isPurple ? "white" : "var(--purple)" }}
            >
              {siteConfig.name}
            </span>
          </Link>

          {variant === "listing" && (
            <div className="hidden lg:flex flex-1 max-w-xl mx-4">
              <SearchBar variant="compact" className="w-full bg-white rounded-lg p-1" />
            </div>
          )}

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors"
                style={{
                  color: isHero || isPurple ? "rgba(255,255,255,0.9)" : "var(--text-dark)",
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="btn-yellow text-sm py-2 px-4 hidden sm:inline-flex"
            >
              Enquiry
            </Link>
         <button
  type="button"
  className="p-2 lg:hidden"
  style={{ color: isHero || isPurple ? "white" : "var(--text-dark)" }}
  aria-label="Menu"
>
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
</button>
          </div>
        </div>
      </div>
    </header>
  );
}
