import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Section } from "@/components/sections/Section";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ContactCta } from "@/components/sections/ContactCta";
import { Button } from "@/components/ui/Button";
import { SERVICE_GROUPS } from "@/content/services";
import { IMAGES } from "@/content/images";
import { ZURICH_AREAS } from "@/content/site";

export const metadata: Metadata = {
  title: "Dienstleistungen - Reinigung im Kanton Zürich",
  description:
    "Alle Reinigungsdienstleistungen: Seniorenservice, Unterhaltsreinigung, Gebäudereinigung, Umzug, Räumung und mehr im Kanton Zürich.",
};

const TRUST_ITEMS = [
  "Persönlich & zuverlässig",
  "Im ganzen Kanton Zürich",
  "Sauber, diskret und sorgfältig",
];

export default function DienstleistungenPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-muted)]">
        <Image
          src={IMAGES.servicesHero.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          aria-hidden
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(248,246,241,0.98)_0%,rgba(248,246,241,0.9)_46%,rgba(248,246,241,0.62)_100%)]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--color-bg)] to-transparent"
        />

        <div className="site-container relative py-20 sm:py-24 lg:py-32">
          <div className="max-w-4xl">
            <p className="mb-5 inline-flex rounded-full border border-[var(--color-border)] bg-white/70 px-4 py-2 text-[0.9rem] font-semibold text-[var(--color-primary-dark)] shadow-[var(--shadow-card)]">
              Reinigung & Seniorenservice
            </p>
            <h1 className="max-w-3xl text-[clamp(3rem,6vw,5.35rem)] font-bold leading-[1.02] text-[var(--color-primary-dark)]">
              Dienstleistungen
            </h1>
            <p className="mt-7 max-w-2xl text-[1.25rem] leading-[1.75] text-[var(--color-text)] sm:text-[1.35rem]">
              Zuverlässige Reinigung mit Herz - für ein gepflegtes Zuhause im ganzen Kanton
              Zürich.
            </p>
            <div className="mt-10">
              <Button href="/kontakt/" variant="primary" className="min-h-[56px] px-8 text-[1rem]">
                Offerte anfragen
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-bg)] py-18 sm:py-24 lg:py-28">
        <div className="site-container">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_430px] xl:grid-cols-[minmax(0,1fr)_500px]">
            <div className="max-w-3xl">
              <p className="mb-5 inline-flex rounded-full bg-[var(--color-primary-light)] px-4 py-2 text-[0.95rem] font-semibold text-[var(--color-primary-dark)]">
                Überblick
              </p>
              <h2 className="max-w-2xl text-[clamp(2rem,3vw,2.75rem)] font-semibold leading-tight text-[var(--color-text)]">
                Die passende Reinigung schnell und einfach finden
              </h2>
              <div className="mt-7 space-y-5 text-[1.08rem] leading-[1.85] text-[var(--color-text-muted)]">
                <p>
                  Wir reinigen Wohnung, Haus oder Firma zuverlässig und kompetent, mit
                  langjähriger Erfahrung und einem Team, das sorgfältig, diskret und persönlich
                  arbeitet.
                </p>
                <p>
                  Wählen Sie unten einfach den passenden Bereich. Jede Dienstleistung führt zu
                  einer klaren Detailseite mit den wichtigsten Informationen.
                </p>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[500px] lg:mx-0">
              <div
                aria-hidden
                className="absolute -right-4 -top-4 h-28 w-28 rounded-[var(--radius-lg)] bg-[var(--color-primary-light)]"
              />
              <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)]">
                <div className="relative aspect-[5/4] bg-[var(--color-muted)]">
                  <Image
                    src={IMAGES.servicesIntro.src}
                    alt={IMAGES.servicesIntro.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 500px"
                    className="object-cover"
                  />
                </div>
                <div className="absolute bottom-5 left-5 right-5 rounded-[var(--radius)] border border-white/70 bg-white/90 p-4 shadow-[var(--shadow-card)] backdrop-blur">
                  <p className="text-[1rem] font-semibold text-[var(--color-primary-dark)]">
                    Seit 2011 für Zürich im Einsatz
                  </p>
                  <p className="mt-1 text-[0.92rem] leading-relaxed text-[var(--color-text-muted)]">
                    Persönlich, zuverlässig und mit Blick fürs Detail.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface-soft)]">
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

      <Section
        title="Alle Dienstleistungen"
        subtitle="Unsere Angebote sind nach typischen Situationen sortiert. So finden Sie schneller die passende Unterstützung für Haushalt, Seniorenservice, Umzug oder Liegenschaft."
        alt
        className="!py-20 sm:!py-28 lg:!py-32"
      >
        <div className="space-y-20">
          {SERVICE_GROUPS.map((group) => {
            const cardGridClass =
              group.items.length === 4
                ? "grid items-stretch gap-8 sm:grid-cols-2 xl:grid-cols-4"
                : group.items.length === 2
                  ? "grid max-w-5xl items-stretch gap-8 sm:grid-cols-2"
                  : "grid items-stretch gap-8 sm:grid-cols-2 xl:grid-cols-3";

            return (
              <section key={group.title} aria-labelledby={`service-group-${group.title}`}>
                <div className="mb-9 max-w-3xl border-l-4 border-[var(--color-primary)] pl-5">
                  <p className="mb-3 text-[0.98rem] font-semibold text-[var(--color-primary-dark)]">
                    Dienstleistungsbereich
                  </p>
                  <h3
                    id={`service-group-${group.title}`}
                    className="text-[1.85rem] font-semibold leading-tight text-[var(--color-text)] sm:text-[2.1rem]"
                  >
                    {group.title}
                  </h3>
                  <p className="mt-4 text-[1.08rem] leading-[1.75] text-[var(--color-text-muted)]">
                    {group.description}
                  </p>
                </div>
                <div className={cardGridClass}>
                  {group.items.map((s) => (
                    <ServiceCard
                      key={s.href}
                      title={s.title}
                      description={s.description}
                      href={s.href}
                      slug={s.slug}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </Section>

      <Section title="Team & Equipment" narrow>
        <div className="prose space-y-4 text-[1.05rem]">
          <p>
            Ausgebildete Mitarbeiter, regelmässige Schulungen und professionelles Equipment: Wir
            bringen alles mit, vom Staubsauger bis zur Teppichmaschine.
          </p>
          <p>
            Wir arbeiten flexibel nach Ihrem Putzplan, für Firmen auch ausserhalb der
            Öffnungszeiten. Auf Wunsch kommen wir für ein kostenloses Beratungsgespräch vor Ort
            vorbei.
          </p>
        </div>
      </Section>

      <Section title="Einsatzgebiet" alt narrow>
        <p className="text-[1.02rem] leading-relaxed text-[var(--color-text-muted)]">
          {ZURICH_AREAS}.
        </p>
        <p className="mt-4 font-medium">Ihre Senioren-Unterhaltsreinigung GmbH Zürich</p>
      </Section>

      <ContactCta />
    </>
  );
}
