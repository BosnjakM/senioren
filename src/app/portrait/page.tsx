import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Heart, Home, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { Section } from "@/components/sections/Section";
import { ContactCta } from "@/components/sections/ContactCta";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Portrait - Senioren-Unterhaltsreinigung GmbH",
  description:
    "Portrait der Senioren-Unterhaltsreinigung GmbH in Zürich: Reinigungsfirma, Seniorenservice und Haushaltshilfe für ein gepflegtes Zuhause.",
};

const PORTRAIT_HERO_IMAGE =
  "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/reinigungsfirma1-2-1024x401.jpg";
const SENIOR_SERVICE_IMAGE =
  "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Seniorenservice-3.jpg";
const HOUSEHOLD_IMAGE =
  "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Unterhaltsreinigung-bei-Privatpersonen-8.jpg";

const TRUST_ITEMS = [
  "Persönlich & diskret",
  "Für Senioren und Angehörige",
  "Reinigung nach Vereinbarung",
];

const VALUES = [
  {
    icon: Heart,
    title: "Fürsorglich",
    text: "Wir unterstützen Menschen, denen der eigene Haushalt im Alter oder durch Einschränkungen schwerer fällt.",
  },
  {
    icon: ShieldCheck,
    title: "Verlässlich",
    text: "Unsere geschulten Mitarbeiter arbeiten sorgfältig, diskret und mit professionellem Material.",
  },
  {
    icon: Sparkles,
    title: "Gründlich",
    text: "Ob einzelne Räume, Fenster, Böden, Küche oder Bad: Wir reinigen dort, wo Hilfe gebraucht wird.",
  },
];

const HOUSEHOLD_AREAS = [
  "Böden saugen, wischen und pflegen",
  "Fenster, Rahmen und Rollläden reinigen",
  "Wohn- und Schlafräume gründlich reinigen",
  "Küche und Bad hygienisch säubern",
  "Teppiche, Schränke und Vorhänge nach Wunsch",
  "Grundreinigung oder einzelne Teilbereiche",
];

export default function PortraitPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-muted)]">
        <Image
          src={PORTRAIT_HERO_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          aria-hidden
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(248,246,241,0.92)_0%,rgba(248,246,241,0.78)_48%,rgba(248,246,241,0.36)_100%)]"
        />
        <div className="site-container relative py-20 sm:py-24 lg:py-32">
          <div className="max-w-4xl">
            <p className="mb-5 inline-flex rounded-full border border-[var(--color-border)] bg-white/75 px-4 py-2 text-[0.92rem] font-semibold text-[var(--color-primary-dark)] shadow-[var(--shadow-card)]">
              Portrait
            </p>
            <h1 className="max-w-3xl text-[clamp(3rem,6vw,5.2rem)] font-bold leading-[1.02] text-[var(--color-primary-dark)]">
              Portrait
            </h1>
            <p className="mt-7 max-w-2xl text-[1.22rem] leading-[1.75] text-[var(--color-text)] sm:text-[1.32rem]">
              Reinigung mit Herz und Erfahrung: professioneller Hausputz und fürsorglicher
              Seniorenservice in Zürich.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href="/kontakt/" variant="primary" className="min-h-[56px] px-8 text-[1rem]">
                Kontakt aufnehmen
              </Button>
              <Button href={SITE.phoneHref} variant="secondary" className="min-h-[56px] px-8 text-[1rem]">
                {SITE.phone}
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
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="mb-5 inline-flex rounded-full bg-[var(--color-primary-light)] px-4 py-2 text-[0.95rem] font-semibold text-[var(--color-primary-dark)]">
              Über uns
            </p>
            <h2 className="max-w-2xl text-[clamp(2rem,3vw,2.7rem)] font-semibold leading-tight text-[var(--color-text)]">
              Daheim ist es am schönsten
            </h2>
            <div className="mt-7 space-y-5 text-[1.08rem] leading-[1.85] text-[var(--color-text-muted)]">
              <p>
                Unser Angebot richtet sich an Menschen, denen es aufgrund des fortgeschrittenen
                Alters oder körperlicher Einschränkungen schwerer fällt, den eigenen Haushalt
                sauber zu halten.
              </p>
              <p>
                Unsere freundlichen und geschulten Mitarbeiter übernehmen die fürsorgliche
                Unterstützung im Alltag und sorgen dafür, dass ein gepflegtes Zuhause erhalten
                bleibt.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-white shadow-[var(--shadow-soft)]">
              <div className="relative aspect-[5/4]">
                <Image
                  src={SENIOR_SERVICE_IMAGE}
                  alt="Seniorenservice und Unterstützung zuhause"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-5 left-5 right-5 rounded-[var(--radius)] border border-white/70 bg-white/90 p-4 shadow-[var(--shadow-card)] backdrop-blur">
                <p className="text-[1rem] font-semibold text-[var(--color-primary-dark)]">
                  Unterstützung für Senioren und Angehörige
                </p>
                <p className="mt-1 text-[0.92rem] leading-relaxed text-[var(--color-text-muted)]">
                  Flexibel, persönlich und auf den Haushalt abgestimmt.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        alt
        title="Eine Reinigungsfirma, die entlastet"
        subtitle="Von der regelmässigen Reinigung bis zur gründlichen Grundreinigung: Wir übernehmen die Arbeiten, die im Alltag schwerfallen."
      >
        <div className="grid gap-7 md:grid-cols-3">
          {VALUES.map((value) => {
            const Icon = value.icon;
            return (
              <article
                key={value.title}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-7 shadow-[var(--shadow-card)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 text-[1.25rem] font-semibold text-[var(--color-text)]">
                  {value.title}
                </h3>
                <p className="mt-3 text-[1rem] leading-[1.75] text-[var(--color-text-muted)]">
                  {value.text}
                </p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section className="!py-20 sm:!py-28 lg:!py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-muted)] shadow-[var(--shadow-soft)]">
              <Image
                src={HOUSEHOLD_IMAGE}
                alt="Professionelle Reinigung im Haushalt"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="mb-5 inline-flex rounded-full bg-[var(--color-primary-light)] px-4 py-2 text-[0.95rem] font-semibold text-[var(--color-primary-dark)]">
              Hausputz nach Vereinbarung
            </p>
            <h2 className="max-w-2xl text-[clamp(2rem,3vw,2.7rem)] font-semibold leading-tight text-[var(--color-text)]">
              Komplette Grundreinigung oder nur einzelne Bereiche
            </h2>
            <div className="mt-7 space-y-5 text-[1.08rem] leading-[1.85] text-[var(--color-text-muted)]">
              <p>
                Ob Parkett, Laminat, Steinfliesen, Teppich oder Betonboden: Wir reinigen Böden je
                nach Beschaffenheit gründlich und mit geeigneten Mitteln.
              </p>
              <p>
                Küche und Bad werden besonders sorgfältig gereinigt. Armaturen, Geräte, Schränke,
                Dusche, WC und Spiegel werden hygienisch gepflegt, damit der Haushalt wieder frisch
                und angenehm wirkt.
              </p>
            </div>

            <ul className="mt-9 grid gap-3 sm:grid-cols-2">
              {HOUSEHOLD_AREAS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[1rem] text-[var(--color-text)]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section
        alt
        title="Flexible Dienstleistungsangebote"
        subtitle="Jeder Haushalt ist anders. Deshalb passen wir Art, Umfang und Zeitpunkt der Reinigung an Ihre Bedürfnisse an."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              icon: Home,
              title: "Einzelne Räume",
              text: "Wenn nur bestimmte Bereiche Unterstützung brauchen, konzentrieren wir uns genau darauf.",
            },
            {
              icon: UsersRound,
              title: "Ganze Wohnung",
              text: "Für einen neuen Glanz reinigen wir die gesamte Räumlichkeit nach abgesprochenem Plan.",
            },
            {
              icon: ShieldCheck,
              title: "Termingerecht",
              text: "Die Reinigung kann auf mehrere Tage verteilt oder zu einem bestimmten Termin erfolgen.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-7 shadow-[var(--shadow-card)]"
            >
              <item.icon className="h-6 w-6 text-[var(--color-primary)]" />
              <h3 className="mt-5 text-[1.25rem] font-semibold text-[var(--color-text)]">
                {item.title}
              </h3>
              <p className="mt-3 text-[1rem] leading-[1.75] text-[var(--color-text-muted)]">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <ContactCta
        title="Möchten Sie uns kennenlernen?"
        text="Rufen Sie uns an oder schreiben Sie uns. Wir beantworten Ihre Fragen und erstellen ein Angebot nach Ihren Wünschen."
      />
    </>
  );
}
