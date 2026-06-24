import Link from "next/link";
import { SERVICES_BASE, serviceHref, ZURICH_AREAS } from "@/content/site";
import type { ServicePage } from "@/content/services";
import { SERVICES, SERVICE_GROUPS } from "@/content/services";
import { getServiceImage } from "@/content/images";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/sections/Section";
import { ContactCta } from "@/components/sections/ContactCta";
import { Button } from "@/components/ui/Button";
import { SiteImage } from "@/components/ui/SiteImage";

interface ServicePageTemplateProps {
  service: ServicePage;
}

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const image = getServiceImage(service.slug);
  const isSenior = service.tone === "senior";

  return (
    <>
      <Hero
        title={service.title}
        subtitle={service.intro}
        compact
        image={image}
        ctas={[
          { label: "Kostenlose Anfrage", href: "/kontakt/", variant: "primary" },
          { label: "Anrufen", href: "tel:+41448304333", variant: "secondary" },
        ]}
      />

      <Section alt={isSenior}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-3">
            <nav
              aria-label="Dienstleistungen"
              className="sticky top-24 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)]"
            >
              <Link
                href={`${SERVICES_BASE}/`}
                className="mb-5 block text-sm font-semibold text-[var(--color-primary-dark)] hover:text-[var(--color-primary-hover)]"
              >
                Alle Dienstleistungen
              </Link>
              <div className="space-y-6">
                {SERVICE_GROUPS.map((group) => (
                  <div key={group.title}>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-text-soft)]">
                      {group.title}
                    </p>
                    <div className="space-y-1">
                      {group.items.map((item) => {
                        const active = item.slug === service.slug;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            className={`block rounded-[10px] px-3 py-2 text-sm font-medium transition-colors ${
                              active
                                ? "bg-[var(--color-primary-light)] text-[var(--color-primary-dark)]"
                                : "text-[var(--color-text-muted)] hover:bg-[var(--color-muted)] hover:text-[var(--color-primary-dark)]"
                            }`}
                          >
                            {item.title}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </nav>
          </aside>

          <div className="lg:col-span-6">
            {service.benefits && (
              <ul className="mb-10 grid gap-3 sm:grid-cols-2">
                {service.benefits.map((b) => (
                  <li
                    key={b}
                    className="border-l-2 border-[var(--color-primary)] py-1 pl-4 text-[0.95rem] text-[var(--color-text-muted)]"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            )}

            <div className="space-y-10">
              {service.sections.map((section, i) => (
                <article key={i}>
                  {section.heading && (
                    <h2 className="mb-4 text-[1.5rem] font-semibold">{section.heading}</h2>
                  )}
                  <div className="prose space-y-4">
                    {section.paragraphs.map((p, j) => (
                      <p key={j}>{p}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {service.listItems && (
              <div className="mt-10 border-t border-[var(--color-border)] pt-10">
                <h2 className="mb-4 text-[1.5rem] font-semibold">Weitere Leistungen</h2>
                <ul className="columns-1 gap-x-8 sm:columns-2">
                  {service.listItems.map((item) => (
                    <li
                      key={item}
                      className="mb-2 break-inside-avoid text-[var(--color-text-muted)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="lg:col-span-3">
            <div className="sticky top-24 space-y-6">
              <SiteImage
                image={image}
                aspect="portrait"
                className="rounded-2xl shadow-[var(--shadow-soft)] ring-1 ring-[var(--color-border)]"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="rounded-2xl bg-[var(--color-primary-light)] p-6">
                <p className="font-serif text-lg font-semibold text-[var(--color-primary-dark)]">
                  Unverbindlich anfragen
                </p>
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                  Wir besuchen Sie gerne vor Ort und erstellen eine Offerte nach Ihren Wünschen.
                </p>
                <Button href="/kontakt/" variant="primary" className="mt-4 w-full !text-center">
                  Kontakt aufnehmen
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section
        title="Einsatzgebiet"
        subtitle="Im gesamten Kanton Zürich für Sie unterwegs."
        alt
        narrow
      >
        <p className="text-[0.95rem] leading-relaxed text-[var(--color-text-muted)]">
          {ZURICH_AREAS}.
        </p>
        <p className="mt-4 font-medium">Ihre Senioren-Unterhaltsreinigung GmbH Zürich</p>
      </Section>

      {service.relatedSlugs && service.relatedSlugs.length > 0 && (
        <Section title="Das könnte Sie auch interessieren">
          <div className="flex flex-wrap gap-2">
            {[...new Set(service.relatedSlugs)].map((slug) => {
              const related = SERVICES[slug];
              if (!related) return null;
              return (
                <Link
                  key={slug}
                  href={serviceHref(slug)}
                  className="rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-[var(--color-border)] hover:ring-[var(--color-primary)]"
                >
                  {related.title}
                </Link>
              );
            })}
          </div>
        </Section>
      )}

      <ContactCta />
    </>
  );
}
