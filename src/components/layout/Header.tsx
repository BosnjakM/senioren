"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { SITE } from "@/content/site";
import { Button } from "@/components/ui/Button";

type NavItem = {
  label: string;
  href: string;
  disabled?: boolean;
};

const MAIN_NAV: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Reinigungsfirma", href: "/reinigungsfirma/" },
  { label: "Dienstleistungen", href: "#", disabled: true },
  { label: "Referenzen", href: "/referenzen/" },
  { label: "Kontakt", href: "/kontakt/" },
] as const;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[rgba(248,246,241,0.92)] backdrop-blur-md">
      <div className="site-container flex h-20 items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="group flex flex-col leading-tight"
          onClick={() => setMobileOpen(false)}
          aria-label="Senioren-Unterhaltsreinigung GmbH – Startseite"
        >
          <span className="font-serif text-[1.2rem] font-semibold tracking-tight text-[var(--color-primary-dark)] group-hover:text-[var(--color-primary)] sm:text-[1.3rem]">
            Senioren-Unterhaltsreinigung
          </span>
          <span className="mt-0.5 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[var(--color-text-soft)]">
            GmbH · Zürich
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Hauptnavigation">
          {MAIN_NAV.map((item) =>
            item.disabled ? (
              <span
                key={item.label}
                aria-disabled="true"
                title="Bald verfügbar"
                className="cursor-not-allowed select-none rounded-full px-4 py-2 text-[0.92rem] font-medium text-[var(--color-text-soft)] opacity-60"
              >
                {item.label}
              </span>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors ${
                  pathname === item.href
                    ? "text-[var(--color-primary)]"
                    : "text-[var(--color-text)] hover:text-[var(--color-primary)]"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Phone + CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-2 text-[0.92rem] font-semibold text-[var(--color-primary-dark)] transition-colors hover:text-[var(--color-primary)]"
          >
            <Phone className="h-4 w-4 text-[var(--color-primary)]" />
            {SITE.phone}
          </a>
          <Button
            href="/kontakt/"
            variant="primary"
            className="!min-h-[44px] !px-5 !py-2.5 !text-[0.9rem]"
          >
            Offerte anfragen
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded-md p-2 text-[var(--color-primary-dark)] transition-colors hover:bg-[var(--color-primary-light)] lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Menü schliessen" : "Menü öffnen"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav
          className="border-t border-[var(--color-border)] bg-[var(--color-surface)] lg:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="site-container py-4">
            {MAIN_NAV.map((item) =>
              item.disabled ? (
                <span
                  key={item.label}
                  aria-disabled="true"
                  className="block cursor-not-allowed border-b border-[var(--color-border-soft)] py-3 font-medium text-[var(--color-text-soft)] opacity-60"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block border-b border-[var(--color-border-soft)] py-3 font-medium text-[var(--color-primary-dark)]"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={SITE.phoneHref}
                className="flex items-center justify-center gap-2 rounded-[var(--radius)] border border-[var(--color-border)] bg-[var(--color-primary-light)] py-3 font-semibold text-[var(--color-primary-dark)]"
              >
                <Phone className="h-5 w-5" />
                {SITE.phone}
              </a>
              <Button href="/kontakt/" variant="primary" className="w-full">
                Offerte anfragen
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
