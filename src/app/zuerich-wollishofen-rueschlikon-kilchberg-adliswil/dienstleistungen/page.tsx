import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/sections/Section";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ContactCta } from "@/components/sections/ContactCta";
import { ImageTextBlock } from "@/components/sections/ImageTextBlock";
import { SERVICE_OVERVIEW_CARDS } from "@/content/services";
import { IMAGES } from "@/content/images";
import { ZURICH_AREAS } from "@/content/site";

export const metadata: Metadata = {
  title: "Dienstleistungen – Reinigung im Kanton Zürich",
  description:
    "Alle Reinigungsdienstleistungen: Seniorenservice, Unterhaltsreinigung, Gebäudereinigung, Umzug, Räumung und mehr – im Kanton Zürich.",
};

export default function DienstleistungenPage() {
  return (
    <>
      <Hero
        title="Dienstleistungen"
        subtitle="Sauber und hygienisch – Ihr Reinigungsteam im ganzen Kanton Zürich."
        compact
        image={IMAGES.team}
        ctas={[{ label: "Kontakt aufnehmen", href: "/kontakt/" }]}
      />

      <Section narrow>
        <ImageTextBlock image={IMAGES.welcome} imagePosition="right">
          <div className="prose space-y-4">
            <p>
              Wir reinigen Wohnung, Haus oder Firma – zuverlässig und kompetent, mit
              langjähriger Erfahrung.
            </p>
            <p>
              Neben dieser Übersicht bieten wir viele weitere Leistungen. Sprechen Sie uns an.
            </p>
          </div>
        </ImageTextBlock>
      </Section>

      <Section title="Unser Portfolio" alt>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_OVERVIEW_CARDS.map((s) => (
            <ServiceCard
              key={s.href}
              title={s.title}
              description={s.description}
              href={s.href}
              slug={s.slug}
            />
          ))}
        </div>
      </Section>

      <Section title="Team & Equipment" narrow>
        <div className="prose space-y-4">
          <p>
            Ausgebildete Mitarbeiter, regelmässige Schulungen – wir bringen alles mit, vom
            Staubsauger bis zur Teppichmaschine.
          </p>
          <p>
            Flexibel nach Ihrem Putzplan, auch ausserhalb der Öffnungszeiten für Firmen.
            Kostenloses Beratungsgespräch vor Ort.
          </p>
        </div>
      </Section>

      <Section title="Einsatzgebiet" alt narrow>
        <p className="text-[0.95rem] leading-relaxed text-[var(--color-text-muted)]">
          {ZURICH_AREAS}.
        </p>
        <p className="mt-4 font-medium">Ihre Senioren-Unterhaltsreinigung GmbH Zürich!</p>
      </Section>

      <ContactCta />
    </>
  );
}
