import type { Metadata } from "next";
import Image from "next/image";
import { Building2, CheckCircle2, MapPin, Phone, UsersRound } from "lucide-react";
import { Section } from "@/components/sections/Section";
import { ContactCta } from "@/components/sections/ContactCta";
import { Button } from "@/components/ui/Button";
import { REFERENCES, type ReferenceEntry } from "@/content/references";
import { IMAGES } from "@/content/images";

export const metadata: Metadata = {
  title: "Referenzen - Pro Senectute & Spitex Zürich",
  description:
    "Referenzen der Senioren-Unterhaltsreinigung GmbH: Zusammenarbeit mit Pro Senectute Kanton Zürich, Spitex Zürich Limmat und Spitex Zürich Sihl.",
};

const PRO_SENECTUTE_LOGO =
  "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/12/logo_desktop_fx_de.png";
const SPITEX_LOGO =
  "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/12/logo.png";

const PRO_SENECTUTE_REFS = REFERENCES.slice(0, 2);
const SPITEX_LIMMAT_REFS = REFERENCES.slice(2, 12);
const SPITEX_SIHL_REFS = REFERENCES.slice(12);

const TRUST_POINTS = [
  "Langjährige Zusammenarbeit",
  "Erfahrung mit Seniorenhaushalten",
  "Diskrete und sorgfältige Ausführung",
];

function ReferenceAddress({ reference }: { reference: ReferenceEntry }) {
  const phoneLines = reference.lines.filter((line) => line.toLowerCase().startsWith("telefon"));
  const addressLines = reference.lines.filter((line) => !line.toLowerCase().startsWith("telefon"));

  return (
    <article className="flex h-full flex-col rounded-[var(--radius)] border border-[var(--color-border)] bg-white p-5 shadow-[var(--shadow-card)]">
      <h3 className="text-[1.08rem] font-semibold leading-snug text-[var(--color-text)]">
        {reference.name}
      </h3>
      <address className="mt-4 space-y-2 not-italic text-[0.98rem] leading-relaxed text-[var(--color-text-muted)]">
        {addressLines.map((line) => (
          <p key={line} className="flex gap-2">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
            <span>{line}</span>
          </p>
        ))}
        {phoneLines.map((line) => (
          <p key={line} className="flex gap-2">
            <Phone className="mt-1 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
            <span>{line}</span>
          </p>
        ))}
      </address>
    </article>
  );
}

function ReferenceGroup({
  title,
  description,
  entries,
}: {
  title: string;
  description: string;
  entries: ReferenceEntry[];
}) {
  return (
    <section aria-labelledby={`reference-${title}`} className="space-y-7">
      <div className="max-w-3xl border-l-4 border-[var(--color-primary)] pl-5">
        <p className="mb-2 text-[0.98rem] font-semibold text-[var(--color-primary-dark)]">
          Referenzbereich
        </p>
        <h2
          id={`reference-${title}`}
          className="text-[1.8rem] font-semibold leading-tight text-[var(--color-text)]"
        >
          {title}
        </h2>
        <p className="mt-3 text-[1.05rem] leading-[1.75] text-[var(--color-text-muted)]">
          {description}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {entries.map((reference) => (
          <ReferenceAddress
            key={reference.name + reference.lines.join()}
            reference={reference}
          />
        ))}
      </div>
    </section>
  );
}

export default function ReferenzenPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-muted)]">
        <Image
          src={IMAGES.seniorService.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          aria-hidden
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(248,246,241,0.9)_0%,rgba(248,246,241,0.74)_50%,rgba(248,246,241,0.32)_100%)]"
        />
        <div className="site-container relative py-20 sm:py-24 lg:py-32">
          <div className="max-w-4xl">
            <p className="mb-5 inline-flex rounded-full border border-[var(--color-border)] bg-white/75 px-4 py-2 text-[0.92rem] font-semibold text-[var(--color-primary-dark)] shadow-[var(--shadow-card)]">
              Vertrauen durch Erfahrung
            </p>
            <h1 className="max-w-3xl text-[clamp(3rem,6vw,5.2rem)] font-bold leading-[1.02] text-[var(--color-primary-dark)]">
              Referenzen
            </h1>
            <p className="mt-7 max-w-2xl text-[1.22rem] leading-[1.75] text-[var(--color-text)] sm:text-[1.32rem]">
              Organisationen aus Zürich vertrauen auf unsere sorgfältige Reinigung und persönliche
              Arbeitsweise.
            </p>
            <div className="mt-10">
              <Button href="/kontakt/" variant="primary" className="min-h-[56px] px-8 text-[1rem]">
                Anfrage stellen
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Section className="!py-18 sm:!py-24 lg:!py-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div>
            <p className="mb-5 inline-flex rounded-full bg-[var(--color-primary-light)] px-4 py-2 text-[0.95rem] font-semibold text-[var(--color-primary-dark)]">
              Auszug aus unseren Referenzen
            </p>
            <h2 className="max-w-2xl text-[clamp(2rem,3vw,2.7rem)] font-semibold leading-tight text-[var(--color-text)]">
              Bewährte Zusammenarbeit mit sozialen Organisationen
            </h2>
            <p className="mt-6 max-w-2xl text-[1.08rem] leading-[1.85] text-[var(--color-text-muted)]">
              Wir haben nicht viele klassische Bewertungen auf der Website, aber starke
              Referenzen: Pro Senectute Kanton Zürich sowie Standorte von Spitex Zürich. Das passt
              zur Firma: ruhig, persönlich, zuverlässig.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <article className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-7 shadow-[var(--shadow-soft)]">
              <div className="flex min-h-[130px] items-center justify-center rounded-[var(--radius)] bg-[var(--color-surface-soft)] p-5">
                <Image
                  src={PRO_SENECTUTE_LOGO}
                  alt="Pro Senectute Kanton Zürich"
                  width={240}
                  height={200}
                  className="h-auto max-h-[120px] w-auto object-contain"
                />
              </div>
              <h3 className="mt-6 text-[1.25rem] font-semibold text-[var(--color-text)]">
                Pro Senectute Kanton Zürich
              </h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-[var(--color-text-muted)]">
                Dienstleistungscenter Zürich und Abteilung Services.
              </p>
            </article>

            <article className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-7 shadow-[var(--shadow-soft)]">
              <div className="flex min-h-[130px] items-center justify-center rounded-[var(--radius)] bg-[var(--color-surface-soft)] p-5">
                <Image
                  src={SPITEX_LOGO}
                  alt="Spitex Zürich"
                  width={450}
                  height={145}
                  className="h-auto max-h-[95px] w-auto object-contain"
                />
              </div>
              <h3 className="mt-6 text-[1.25rem] font-semibold text-[var(--color-text)]">
                Spitex Zürich
              </h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-[var(--color-text-muted)]">
                Referenzstandorte von Spitex Zürich Limmat und Spitex Zürich Sihl.
              </p>
            </article>
          </div>
        </div>
      </Section>

      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface-soft)]">
        <div className="site-container py-7 sm:py-8">
          <ul className="grid gap-4 md:grid-cols-3">
            {TRUST_POINTS.map((item) => (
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
        title="Referenzstandorte"
        subtitle="Eine Auswahl von Organisationen und Zentren, mit denen die Senioren-Unterhaltsreinigung GmbH verbunden ist."
        alt
        className="!py-20 sm:!py-28 lg:!py-32"
      >
        <div className="space-y-20">
          <ReferenceGroup
            title="Pro Senectute Kanton Zürich"
            description="Zusammenarbeit rund um Dienstleistungen und Services für ältere Menschen im Kanton Zürich."
            entries={PRO_SENECTUTE_REFS}
          />

          <ReferenceGroup
            title="Spitex Zürich Limmat"
            description="Geschäftsstelle und Zentren in Zürich, unter anderem Affoltern, Rigiplatz, Altstetten und Schwamendingen."
            entries={SPITEX_LIMMAT_REFS}
          />

          <ReferenceGroup
            title="Spitex Zürich Sihl"
            description="Weitere Zürcher Standorte, darunter Albisrieden, Wiedikon, Enge, Leimbach, Wollishofen und Wipkingen."
            entries={SPITEX_SIHL_REFS}
          />
        </div>
      </Section>

      <Section title="Warum das zählt" narrow>
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            { icon: UsersRound, title: "Persönlich", text: "Verlässliche Ansprechpartner und ein respektvoller Umgang." },
            { icon: Building2, title: "Erfahren", text: "Praxis mit Privathaushalten, Zentren und sozialen Organisationen." },
            { icon: CheckCircle2, title: "Sorgfältig", text: "Saubere Arbeit, diskret ausgeführt und klar abgesprochen." },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-[var(--radius)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-card)]"
            >
              <item.icon className="h-6 w-6 text-[var(--color-primary)]" />
              <h3 className="mt-4 text-[1.15rem] font-semibold text-[var(--color-text)]">
                {item.title}
              </h3>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-[var(--color-text-muted)]">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <ContactCta
        title="Werden Sie unser nächster zufriedener Kunde"
        text="Ob privat, als Angehörige oder als Organisation - wir freuen uns auf Ihre Anfrage."
      />
    </>
  );
}
