import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Shield, Sparkles, Users, Check } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/sections/Section";
import { ContactCta } from "@/components/sections/ContactCta";
import { Button } from "@/components/ui/Button";
import { IMAGES } from "@/content/images";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Reinigungsfirma Zürich – Hausputz nach Vereinbarung",
  description:
    "Professionelle Reinigungsfirma in Zürich für Senioren und Privatkunden. Grundreinigung, Fensterputz, Küche und Bad – zuverlässig mit festem Stundentarif inkl. Material.",
};

const VALUES = [
  {
    icon: Shield,
    title: "Diskret & vertrauensvoll",
    text: "Auch in Ihrer Abwesenheit – immer mit denselben, geschulten Mitarbeitern, denen Sie Ihren Schlüssel anvertrauen können.",
  },
  {
    icon: Sparkles,
    title: "Alles dabei",
    text: "Wir bringen sämtliche Reinigungsmittel, Geräte und Verbrauchsmaterialien selbst mit – Sie müssen nichts vorbereiten.",
  },
  {
    icon: Users,
    title: "Persönlich vor Ort",
    text: "Vor jedem Auftrag besichtigen wir Ihren Haushalt persönlich und besprechen alles in Ruhe mit Ihnen.",
  },
];

const TARIF_INCLUDES = [
  "Anfahrt im Kanton Zürich",
  "Alle Reinigungsmittel und Geräte",
  "Geschultes, festangestelltes Personal",
  "Versicherung und Haftpflicht",
  "Putzplan nach Ihren Wünschen",
  "Persönliche Ansprechperson",
];

const SERVICE_AREAS = [
  {
    title: "Wohnräume & Schlafzimmer",
    items: [
      "Staub und Spinnweben",
      "Böden saugen und nasswischen",
      "Möbel und Oberflächen abwischen",
      "Optional Schränke, Vorhänge und Betten",
    ],
  },
  {
    title: "Küche",
    items: [
      "Herd, Backofen, Dampfabzug",
      "Entkalken und Entfetten",
      "Schränke ausräumen und reinigen",
      "Geschirrspüler, Kühlschrank, Abwasch",
    ],
  },
  {
    title: "Bad & WC",
    items: [
      "Hygienische Tiefenreinigung",
      "Dusche, Badewanne und WC",
      "Armaturen entkalken",
      "Spiegel, Fliesen und Boden",
    ],
  },
  {
    title: "Fenster & Boden",
    items: [
      "Schlierenfreie Fensterreinigung",
      "Rahmen, Rollläden und Lamellen",
      "Parkett, Laminat oder Stein",
      "Teppichreinigung auf Wunsch",
    ],
  },
];

export default function ReinigungsfirmaPage() {
  return (
    <>
      <Hero
        compact
        image={IMAGES.reinigungsfirma}
        eyebrow="Reinigungsfirma · Zürich"
        title="Hausputz nach Vereinbarung."
        subtitle="Wir kümmern uns persönlich und sorgfältig um Ihren Haushalt – mit festem Stundentarif, allem Material und einem eingespielten Team aus Zürich."
        ctas={[{ label: "Offerte anfragen", href: "/kontakt/" }]}
      />

      {/* Intro / Story */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-20">
          <div className="lg:col-span-6 lg:order-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-muted)] shadow-[var(--shadow-soft)]">
              <Image
                src={IMAGES.welcome.src}
                alt={IMAGES.welcome.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </div>
          <div className="lg:col-span-6 lg:order-1">
            <p className="eyebrow mb-5">Über uns</p>
            <h2 className="text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold tracking-tight">
              Eine kleine, eingespielte Reinigungsfirma aus Zürich
            </h2>
            <div className="prose mt-7 space-y-5">
              <p>
                Auch Seniorinnen und Senioren legen Wert auf ein sauberes Zuhause. Wenn der Hausputz schwerer fällt, übernehmen wir als professionelle Reinigungsfirma alle gewünschten Arbeiten – vom regelmässigen Fensterputz bis zur gründlichen Frühjahrsreinigung.
              </p>
              <p>
                Unsere Mitarbeiter kommen zur gewünschten Zeit – auch in Ihrer Abwesenheit – und bringen alle Reinigungsutensilien sowie professionelles Material mit. Sie müssen sich um nichts kümmern.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/kontakt/" variant="primary">
                Unverbindlich anfragen
              </Button>
              <Button href={SITE.phoneHref} variant="secondary">
                {SITE.phone}
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Werte */}
      <Section
        alt
        eyebrow="Unser Versprechen"
        title="Warum Kunden uns seit Jahren vertrauen"
        subtitle="Wir versprechen nichts, was wir nicht halten können. Stattdessen liefern wir konstante Qualität – Termin für Termin."
      >
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {VALUES.map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="flex flex-col gap-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="font-serif text-[1.2rem] font-semibold text-[var(--color-primary-dark)]">
                  {value.title}
                </h3>
                <p className="text-[0.96rem] leading-[1.7] text-[var(--color-text-muted)]">
                  {value.text}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Leistungsbereiche */}
      <Section
        eyebrow="Was wir reinigen"
        title="Vom Wohnzimmer bis zum Badezimmer"
        subtitle="Wir reinigen alle Bereiche Ihres Haushalts mit derselben Sorgfalt. Auf Wunsch konzentrieren wir uns auch nur auf bestimmte Räume."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_AREAS.map((area) => (
            <article
              key={area.title}
              className="flex flex-col gap-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7"
            >
              <h3 className="font-serif text-[1.1rem] font-semibold text-[var(--color-primary-dark)]">
                {area.title}
              </h3>
              <ul className="space-y-2.5 text-[0.92rem] leading-[1.6] text-[var(--color-text-muted)]">
                {area.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 inline-block h-1 w-1 flex-shrink-0 rounded-full bg-[var(--color-primary)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      {/* Tarif */}
      <Section alt>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-20">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-5">Stundentarif</p>
            <h2 className="text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold tracking-tight">
              Fairer Festpreis – alles inklusive
            </h2>
            <p className="mt-7 max-w-xl text-[1.05rem] leading-[1.7] text-[var(--color-text-muted)]">
              Wir arbeiten mit einem festen Stundentarif. Damit wissen Sie immer genau, was Sie erwartet – ohne versteckte Kosten, ohne Überraschungen.
            </p>

            <ul className="mt-9 grid gap-3 sm:grid-cols-2">
              {TARIF_INCLUDES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[0.95rem] text-[var(--color-text)]"
                >
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)]">
                    <Check className="h-3 w-3 text-[var(--color-primary)]" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Button href="/kontakt/" variant="primary">
                Stundentarif anfragen
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 shadow-[var(--shadow-soft)] sm:p-10">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                  <Clock className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary-dark)]">
                  Termin & Ablauf
                </p>
              </div>
              <ol className="mt-7 space-y-6">
                <TimelineItem
                  step="01"
                  title="Anfrage & Besichtigung"
                  text="Sie melden sich telefonisch oder per Formular. Wir vereinbaren einen Termin zur kostenlosen Besichtigung."
                />
                <TimelineItem
                  step="02"
                  title="Unverbindliche Offerte"
                  text="Sie erhalten ein transparentes Angebot mit Stundentarif und geplantem Umfang – ohne Verpflichtung."
                />
                <TimelineItem
                  step="03"
                  title="Reinigung beginnt"
                  text="Zum vereinbarten Termin reinigt unser Team Ihren Haushalt – mit allem nötigen Material und Sorgfalt."
                />
              </ol>
            </div>
          </div>
        </div>
      </Section>

      <ContactCta
        title="Bereit für ein gepflegtes Zuhause?"
        text="Rufen Sie uns an oder schreiben Sie uns – wir machen Ihnen ein faires, unverbindliches Angebot."
      />
    </>
  );
}

interface TimelineItemProps {
  step: string;
  title: string;
  text: string;
}

function TimelineItem({ step, title, text }: TimelineItemProps) {
  return (
    <li className="flex items-baseline gap-5 border-b border-[var(--color-border-soft)] pb-5 last:border-0 last:pb-0">
      <span className="font-serif text-[1.7rem] font-bold leading-none text-[var(--color-primary)]/35">
        {step}
      </span>
      <div className="flex-1">
        <h3 className="font-serif text-[1.05rem] font-semibold text-[var(--color-primary-dark)]">
          {title}
        </h3>
        <p className="mt-2 text-[0.92rem] leading-[1.65] text-[var(--color-text-muted)]">
          {text}
        </p>
      </div>
    </li>
  );
}
