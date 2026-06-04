import Image from "next/image";
import Link from "next/link";
import { SITE, NAV_SERVICES, SERVICES_BASE } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface-soft)]">
      <div className="site-container py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center transition-opacity hover:opacity-85"
              aria-label="Senioren-Unterhaltsreinigung GmbH - Startseite"
            >
              <Image
                src="/images/senioren_unterhaltsreinigung_logo.png"
                alt="Senioren-Unterhaltsreinigung GmbH Zuerich"
                width={157}
                height={84}
                className="h-20 w-auto"
              />
            </Link>
            <address className="mt-5 not-italic text-[0.95rem] leading-relaxed text-[var(--color-text-muted)]">
              {SITE.address.street}
              <br />
              {SITE.address.city}
            </address>
          </div>

          <div>
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary-dark)]">
              Navigation
            </p>
            <ul className="space-y-2.5 text-[0.95rem]">
              <li>
                <Link
                  href="/"
                  className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/reinigungsfirma/"
                  className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                >
                  Reinigungsfirma
                </Link>
              </li>
              <li>
                <Link
                  href={`${SERVICES_BASE}/`}
                  className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                >
                  Dienstleistungen
                </Link>
              </li>
              <li>
                <Link
                  href="/referenzen/"
                  className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                >
                  Referenzen
                </Link>
              </li>
              <li>
                <Link
                  href="/kontakt/"
                  className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                >
                  Kontakt
                </Link>
              </li>
              <li>
                <Link
                  href="/umzugsreinigung/"
                  className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                >
                  Umzugsreinigung
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary-dark)]">
              Leistungen
            </p>
            <ul className="space-y-2.5 text-[0.95rem]">
              {NAV_SERVICES.slice(0, 8).map((s) => (
                <li key={s.slug + s.label}>
                  <Link
                    href={s.href ?? `${SERVICES_BASE}/${s.slug}/`}
                    className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary-dark)]">
              Kontakt
            </p>
            <ul className="space-y-2.5 text-[0.95rem] text-[var(--color-text-muted)]">
              <li>
                <a href={SITE.phoneHref} className="hover:text-[var(--color-primary)]">
                  Telefon: {SITE.phone}
                </a>
              </li>
              <li>Fax: {SITE.fax}</li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="break-all hover:text-[var(--color-primary)]"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-[var(--color-border)] pt-7 text-center text-[0.82rem] text-[var(--color-text-soft)] sm:flex sm:items-center sm:justify-between sm:text-left">
          <span>
            © {new Date().getFullYear()} {SITE.name}. Alle Rechte vorbehalten.
          </span>
          <span className="mt-2 block text-[var(--color-text-soft)] sm:mt-0">
            Reinigungsdienst &amp; Seniorenservice · Region Zuerich
          </span>
        </div>
      </div>
    </footer>
  );
}
