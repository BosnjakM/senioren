import type { Metadata } from "next";
import { Phone, Mail, MapPin, Printer, Clock } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/sections/Section";
import { ContactForm } from "@/components/forms/ContactForm";
import { SITE } from "@/content/site";
import { IMAGES } from "@/content/images";

export const metadata: Metadata = {
  title: "Kontakt – Anfrage & Beratung",
  description:
    "Kontakt zur Senioren-Unterhaltsreinigung GmbH in Zürich: Telefon 044 830 43 33, E-Mail oder Kontaktformular. Unverbindliche Beratung vor Ort.",
};

const OPENING_HOURS = [
  { day: "Montag – Freitag", time: "08:00 – 12:00 · 13:00 – 17:00" },
  { day: "Samstag & Sonntag", time: "Geschlossen" },
];

export default function KontaktPage() {
  return (
    <>
      <Hero
        compact
        image={IMAGES.welcome}
        eyebrow="Kontakt"
        title="Wir hören Ihnen zu."
        subtitle="Schreiben Sie uns oder rufen Sie an – wir beraten Sie unverbindlich und erstellen ein faires Angebot, das genau zu Ihrem Haushalt passt."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Linke Spalte – Kontaktinformationen */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow mb-5">So erreichen Sie uns</p>
            <h2 className="text-[clamp(1.65rem,2.6vw,2.15rem)] font-bold tracking-tight">
              Persönlich, direkt und ohne Umwege
            </h2>
            <p className="mt-5 text-[1rem] leading-[1.7] text-[var(--color-text-muted)]">
              Wir nehmen uns Zeit für Ihre Anfrage und melden uns in der Regel innerhalb von 24 Stunden zurück.
            </p>

            <ul className="mt-10 space-y-6">
              <ContactItem
                icon={Phone}
                label="Telefon"
                value={
                  <a
                    href={SITE.phoneHref}
                    className="text-[1.15rem] font-semibold text-[var(--color-primary-dark)] hover:text-[var(--color-primary)]"
                  >
                    {SITE.phone}
                  </a>
                }
              />
              <ContactItem
                icon={Printer}
                label="Fax"
                value={
                  <span className="text-[0.95rem] text-[var(--color-text-muted)]">
                    {SITE.fax}
                  </span>
                }
              />
              <ContactItem
                icon={Mail}
                label="E-Mail"
                value={
                  <a
                    href={`mailto:${SITE.email}`}
                    className="break-all text-[0.95rem] font-medium text-[var(--color-primary-dark)] hover:text-[var(--color-primary)]"
                  >
                    {SITE.email}
                  </a>
                }
              />
              <ContactItem
                icon={MapPin}
                label="Adresse"
                value={
                  <address className="not-italic text-[0.95rem] leading-relaxed text-[var(--color-text-muted)]">
                    {SITE.address.company}
                    <br />
                    {SITE.address.street}
                    <br />
                    {SITE.address.city}
                  </address>
                }
              />
            </ul>

            <div className="mt-10 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                  <Clock className="h-4 w-4" strokeWidth={2} />
                </span>
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary-dark)]">
                  Öffnungszeiten
                </p>
              </div>
              <ul className="mt-5 space-y-3">
                {OPENING_HOURS.map((entry) => (
                  <li
                    key={entry.day}
                    className="flex flex-col gap-1 border-b border-[var(--color-border-soft)] pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <span className="text-[0.9rem] font-medium text-[var(--color-primary-dark)]">
                      {entry.day}
                    </span>
                    <span className="text-[0.9rem] text-[var(--color-text-muted)]">
                      {entry.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Rechte Spalte – Formular */}
          <div className="lg:col-span-7">
            <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7 shadow-[var(--shadow-soft)] sm:p-10">
              <p className="eyebrow mb-5">Anfrage senden</p>
              <h2 className="text-[clamp(1.55rem,2.4vw,2rem)] font-bold tracking-tight">
                Schreiben Sie uns eine Nachricht
              </h2>
              <p className="mt-4 text-[0.95rem] text-[var(--color-text-muted)]">
                Felder mit <span className="text-[var(--color-primary)]">*</span> sind Pflichtfelder.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Karte */}
      <Section alt eyebrow="Standort" title="Uetlibergstrasse 262, 8045 Zürich">
        <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)]">
          <iframe
            title={SITE.address.full}
            src={SITE.mapEmbed}
            className="h-[420px] w-full border-0 sm:h-[480px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Section>
    </>
  );
}

interface ContactItemProps {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  value: React.ReactNode;
}

function ContactItem({ icon: Icon, label, value }: ContactItemProps) {
  return (
    <li className="flex items-start gap-4">
      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
        <Icon className="h-5 w-5" strokeWidth={1.8} />
      </span>
      <div className="min-w-0 pt-1">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-soft)]">
          {label}
        </p>
        <div className="mt-1.5">{value}</div>
      </div>
    </li>
  );
}
