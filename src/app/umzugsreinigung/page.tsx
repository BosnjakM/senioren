import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/sections/Section";
import { ImageTextBlock } from "@/components/sections/ImageTextBlock";
import { ContactCta } from "@/components/sections/ContactCta";
import { Button } from "@/components/ui/Button";
import { IMAGES, getServiceImage } from "@/content/images";
import { ZURICH_AREAS, SERVICES_BASE } from "@/content/site";

export const metadata: Metadata = {
  title: "Umzugsreinigung Zürich mit Übergabegarantie",
  description:
    "Professionelle Umzugsreinigung für Senioren in Zürich. Endreinigung mit Übergabegarantie, Entrümpelung und fachgerechter Entsorgung – zuverlässig und diskret.",
};

export default function UmzugsreinigungPage() {
  return (
    <>
      <Hero
        title="Professionelle Umzugsreinigung"
        subtitle="Endreinigung mit Übergabegarantie – damit der Vermieter zufrieden ist und Sie sich auf Ihr neues Zuhause konzentrieren können."
        image={IMAGES.umzug}
        ctas={[
          { label: "Jetzt Anfrage stellen", href: "/kontakt/" },
          { label: "Anrufen", href: "tel:+41448304333", variant: "secondary" },
        ]}
      />

      <Section>
        <div className="mx-auto max-w-3xl">
          <ul className="grid gap-4 border-y border-[var(--color-border)] py-8 sm:grid-cols-2">
            {[
              "Übergabegarantie bei jeder Umzugsreinigung",
              "Kenntnis der Anforderungen bei Endreinigungen",
              "Entrümpelung und fachgerechte Entsorgung",
              "Komplettes Equipment inklusive",
            ].map((b) => (
              <li key={b} className="text-[1.05rem] text-[var(--color-text-muted)]">
                {b}
              </li>
            ))}
          </ul>
          <div className="prose mt-8 space-y-4">
            <p>
              Nach dem Umzug bleibt oft die Reinigung der leeren Wohnung. Wir sorgen schnell und
              zuverlässig dafür, dass sie dem nächsten Mieter sauber übergeben werden kann.
            </p>
            <p>
              Die Abnahme durch den Vermieter kennen wir genau – wir reinigen so gründlich, bis
              er zufrieden ist. Bei jeder Umzugsreinigung gewähren wir eine Übergabegarantie.
            </p>
          </div>
          <Button href="/kontakt/" variant="primary" className="mt-8">
            Unverbindliches Angebot
          </Button>
        </div>
      </Section>

      <Section alt>
        <ImageTextBlock image={getServiceImage("entruempelung")} imagePosition="right">
          <h2 className="text-[1.75rem] font-semibold">
            Glasreinigung, Teppichreinigung und Entrümpelung
          </h2>
          <div className="prose mt-6 space-y-4">
            <p>
              Müll und Sperrmüll werden getrennt und fachgerecht entsorgt – auch problematische
              Stoffe wie Farben, Medikamente oder Elektroschrott.
            </p>
            <p>
              Sie konzentrieren sich auf Ihr neues Zuhause – wir übernehmen die Endreinigung mit
              allem notwendigen Equipment.
            </p>
          </div>
        </ImageTextBlock>
      </Section>

      <Section title="Ablauf" narrow>
        <ol className="space-y-6">
          {[
            "Kontakt und Besichtigung vor Ort",
            "Unverbindliche Offerte",
            "Professionelle Endreinigung",
            "Übergabe mit Garantie",
          ].map((step, i) => (
            <li key={step} className="flex gap-4 border-b border-[var(--color-border)] pb-6 last:border-0">
              <span className="font-serif text-2xl font-semibold text-[var(--color-primary)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="pt-1 text-[1.05rem] text-[var(--color-text-muted)]">{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Einsatzgebiet" alt narrow>
        <p className="text-[0.95rem] leading-relaxed text-[var(--color-text-muted)]">
          {ZURICH_AREAS}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={`${SERVICES_BASE}/umzug/`} variant="secondary">
            Umzugshilfe
          </Button>
          <Button href={`${SERVICES_BASE}/raeumung/`} variant="secondary">
            Räumung
          </Button>
        </div>
      </Section>

      <ContactCta
        title="Umzugsreinigung anfragen"
        text="Telefon oder Formular – wir melden uns zeitnah bei Ihnen."
      />
    </>
  );
}
