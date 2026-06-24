import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Printer } from "lucide-react";
import { Section } from "@/components/sections/Section";
import { ContactForm } from "@/components/forms/ContactForm";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Kontakt - Anfrage & Beratung",
  description:
    "Kontakt zur Senioren-Unterhaltsreinigung GmbH in Zürich: Telefon 044 830 43 33, E-Mail oder Kontaktformular. Unverbindliche Beratung vor Ort.",
};

const OPENING_HOURS = [
  { day: "Montag - Freitag", time: "08:00 - 12:00 · 13:00 - 17:00" },
  { day: "Samstag & Sonntag", time: "Geschlossen" },
];

const TRUST_ITEMS = [
  "Unverbindliche Beratung",
  "Persönliche Rückmeldung",
  "Faire Offerte nach Bedarf",
];

const CONTACT_HERO_IMAGE =
  "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/kontakt1-1-scaled.jpg";

export default function KontaktPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-muted)]">
        <Image
          src={CONTACT_HERO_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          aria-hidden
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(248,246,241,0.9)_0%,rgba(248,246,241,0.76)_48%,rgba(248,246,241,0.34)_100%)]"
        />
        <div className="site-container relative py-20 sm:py-24 lg:py-32">
          <div className="max-w-4xl">
            <p className="mb-5 inline-flex rounded-full border border-[var(--color-border)] bg-white/75 px-4 py-2 text-[0.92rem] font-semibold text-[var(--color-primary-dark)] shadow-[var(--shadow-card)]">
              Kontakt & Beratung
            </p>
            <h1 className="max-w-3xl text-[clamp(3rem,6vw,5.2rem)] font-bold leading-[1.02] text-[var(--color-primary-dark)]">
              Wir hören Ihnen zu.
            </h1>
            <p className="mt-7 max-w-2xl text-[1.22rem] leading-[1.75] text-[var(--color-text)] sm:text-[1.32rem]">
              Schreiben Sie uns oder rufen Sie an. Wir beraten Sie ruhig, persönlich und
              unverbindlich.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href={SITE.phoneHref} variant="primary" className="min-h-[56px] px-8 text-[1rem]">
                Direkt anrufen
              </Button>
              <Button href="#kontaktformular" variant="secondary" className="min-h-[56px] px-8 text-[1rem]">
                Nachricht schreiben
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface-soft)]">
        <div className="site-container py-7 sm:py-8">
          <ul className="grid gap-4 md:grid-cols-3">
            {TRUST_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-[var(--radius)] border border-[var(--color-border)] bg-white px-5 py-4 text-[1rem] font-semibold text-[var(--color-text)] shadow-[var(--shadow-card)]"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section className="!py-20 sm:!py-28 lg:!py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <p className="mb-5 inline-flex rounded-full bg-[var(--color-primary-light)] px-4 py-2 text-[0.95rem] font-semibold text-[var(--color-primary-dark)]">
              So erreichen Sie uns
            </p>
            <h2 className="max-w-lg text-[clamp(2rem,3vw,2.65rem)] font-semibold leading-tight text-[var(--color-text)]">
              Persönlich, direkt und ohne Umwege
            </h2>
            <p className="mt-6 max-w-xl text-[1.08rem] leading-[1.85] text-[var(--color-text-muted)]">
              Wir nehmen uns Zeit für Ihre Anfrage und melden uns zeitnah zurück. Am Telefon
              klären wir oft schon die wichtigsten Fragen.
            </p>

            <div className="mt-10 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-soft)] sm:p-7">
              <ul className="space-y-6">
                <ContactItem
                  icon={Phone}
                  label="Telefon"
                  value={
                    <a
                      href={SITE.phoneHref}
                      className="text-[1.25rem] font-semibold text-[var(--color-primary-dark)] hover:text-[var(--color-primary-hover)]"
                    >
                      {SITE.phone}
                    </a>
                  }
                />
                <ContactItem
                  icon={Mail}
                  label="E-Mail"
                  value={
                    <a
                      href={`mailto:${SITE.email}`}
                      className="break-all text-[1rem] font-medium text-[var(--color-primary-dark)] hover:text-[var(--color-primary-hover)]"
                    >
                      {SITE.email}
                    </a>
                  }
                />
                <ContactItem
                  icon={Printer}
                  label="Fax"
                  value={<span className="text-[1rem] text-[var(--color-text-muted)]">{SITE.fax}</span>}
                />
                <ContactItem
                  icon={MapPin}
                  label="Adresse"
                  value={
                    <address className="not-italic text-[1rem] leading-relaxed text-[var(--color-text-muted)]">
                      {SITE.address.company}
                      <br />
                      {SITE.address.street}
                      <br />
                      {SITE.address.city}
                    </address>
                  }
                />
              </ul>
            </div>

            <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-primary-light)]/55 p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--color-primary)] shadow-[var(--shadow-card)]">
                  <Clock className="h-5 w-5" strokeWidth={2} />
                </span>
                <p className="text-[0.95rem] font-semibold text-[var(--color-primary-dark)]">
                  Öffnungszeiten
                </p>
              </div>
              <ul className="mt-5 space-y-3">
                {OPENING_HOURS.map((entry) => (
                  <li
                    key={entry.day}
                    className="flex flex-col gap-1 border-b border-[var(--color-primary)]/15 pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <span className="text-[0.98rem] font-semibold text-[var(--color-text)]">
                      {entry.day}
                    </span>
                    <span className="text-[0.98rem] text-[var(--color-text-muted)]">
                      {entry.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div id="kontaktformular" className="scroll-mt-28 lg:col-span-7">
            <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-white p-7 shadow-[var(--shadow-soft)] sm:p-10">
              <p className="mb-5 inline-flex rounded-full bg-[var(--color-primary-light)] px-4 py-2 text-[0.95rem] font-semibold text-[var(--color-primary-dark)]">
                Anfrage senden
              </p>
              <h2 className="text-[clamp(1.8rem,2.7vw,2.35rem)] font-semibold leading-tight text-[var(--color-text)]">
                Schreiben Sie uns eine Nachricht
              </h2>
              <p className="mt-4 text-[1rem] leading-relaxed text-[var(--color-text-muted)]">
                Erzählen Sie uns kurz, wobei wir Sie unterstützen dürfen. Felder mit{" "}
                <span className="font-semibold text-[var(--color-primary)]">*</span> sind
                Pflichtfelder.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        alt
        title="Uetlibergstrasse 262, 8045 Zürich"
        subtitle="Hier finden Sie uns. Termine und Besichtigungen stimmen wir gerne persönlich mit Ihnen ab."
      >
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
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
        <Icon className="h-5 w-5" strokeWidth={1.8} />
      </span>
      <div className="min-w-0 pt-1">
        <p className="text-[0.82rem] font-semibold text-[var(--color-text-soft)]">{label}</p>
        <div className="mt-1.5">{value}</div>
      </div>
    </li>
  );
}
