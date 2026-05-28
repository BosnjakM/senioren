import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/sections/Section";
import { ContactCta } from "@/components/sections/ContactCta";
import { REFERENCES } from "@/content/references";
import { IMAGES } from "@/content/images";

export const metadata: Metadata = {
  title: "Referenzen – Pro Senectute & Zentren Zürich",
  description:
    "Referenzen der Senioren-Unterhaltsreinigung GmbH: Zusammenarbeit mit Pro Senectute Kanton Zürich und Zentren in der Stadt Zürich.",
};

export default function ReferenzenPage() {
  return (
    <>
      <Hero
        title="Referenzen"
        subtitle="Langjährige Zusammenarbeit mit Organisationen und Zentren im Kanton Zürich."
        compact
        image={IMAGES.team}
      />

      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REFERENCES.map((ref) => (
            <article
              key={ref.name + ref.lines[0]}
              className="rounded-xl bg-white p-6 ring-1 ring-[var(--color-border)]"
            >
              <h2 className="font-serif text-base font-semibold leading-snug">{ref.name}</h2>
              <address className="mt-3 not-italic">
                {ref.lines.map((line) => (
                  <p key={line} className="text-sm text-[var(--color-text-muted)]">
                    {line}
                  </p>
                ))}
              </address>
            </article>
          ))}
        </div>
      </Section>

      <ContactCta
        title="Werden Sie unser nächster zufriedener Kunde"
        text="Ob privat oder als Organisation – wir freuen uns auf Ihre Anfrage."
      />
    </>
  );
}
