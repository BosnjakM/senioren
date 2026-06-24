import type { Metadata } from "next";
import Image from "next/image";
import { Check, Heart, Leaf, ShieldCheck } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/sections/Section";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ContactCta } from "@/components/sections/ContactCta";
import { Button } from "@/components/ui/Button";
import { SITE, SERVICES_BASE } from "@/content/site";
import { IMAGES, type SiteImage } from "@/content/images";
import { REFERENCES } from "@/content/references";

export const metadata: Metadata = {
  title: "Senioren Unterhaltsreinigung | Reinigung & Seniorenservice Zürich",
  description:
    "Reinigungsdienst in Zürich und Umgebung: Seniorenservice, Unterhaltsreinigung, Haushaltshilfe, Umzug und Räumung. Zuverlässig, diskret und persönlich – seit 2011 für Sie da.",
};

const HERO_VIDEO_SRC = "/videos/AdobeStock_549872382_Video_HD_Preview.mov";
const HERO_FALLBACK_IMAGE: SiteImage = {
  src: "/images/welcome-cleaning.jpg",
  alt: "Professionelle Reinigung in einem hellen Zürcher Haushalt",
};

const HIGHLIGHT_SERVICES = [
  {
    slug: "unterhaltsreinigung",
    title: "Unterhaltsreinigung",
    description:
      "Regelmässige Reinigung Ihrer Wohnung oder Ihres Hauses – flexibel nach Bedarf oder mit festem Putzplan.",
    href: `${SERVICES_BASE}/unterhaltsreinigung/`,
  },
  {
    slug: "seniorenservice",
    title: "Seniorenservice",
    description:
      "Fürsorgliche Unterstützung für Senioren und Angehörige – Haushaltshilfe, Reinigung und mehr, persönlich und diskret.",
    href: `${SERVICES_BASE}/seniorenservice/`,
  },
  {
    slug: "umzugsreinigung",
    title: "Umzugsreinigung",
    description:
      "Professionelle Endreinigung bei Umzug – mit Übergabegarantie und Erfahrung mit der Abnahme durch Vermieter.",
    href: `${SERVICES_BASE}/umzugsreinigung/`,
  },
  {
    slug: "raeumung",
    title: "Räumung & Entrümpelung",
    description:
      "Diskrete Wohnungs- und Haushaltsauflösungen mit fachgerechter Entsorgung – schnell, sauber und zuverlässig.",
    href: `${SERVICES_BASE}/raeumung/`,
  },
];

const ADVANTAGES = [
  {
    icon: Heart,
    title: "Persönlich & diskret",
    text: "Wir kommen immer mit denselben, geschulten Mitarbeitern – damit Vertrauen wachsen kann.",
  },
  {
    icon: ShieldCheck,
    title: "Seit 2011 erfahren",
    text: "Mit Wurzeln bei der Pro Senectute Kanton Zürich – ein eingespieltes Team mit langjähriger Praxis.",
  },
  {
    icon: Leaf,
    title: "Umweltbewusst",
    text: "Wir arbeiten mit umweltfreundlichen Reinigungsmitteln und eigenem, professionellem Equipment.",
  },
];

const CHECKLIST = [
  "Regelmässige Unterhalts- und Wohnungsreinigung",
  "Fenster-, Teppich- und Grundreinigung",
  "Haushaltshilfe und Frühlingsputz",
  "Umzug, Räumung und Entrümpelung",
  "Umzugsreinigung mit Übergabegarantie",
  "Gebäudereinigung für Firmen und Verwaltungen",
];

export default function HomePage() {
  return (
    <>
      <Hero
        image={HERO_FALLBACK_IMAGE}
        videoSrc={HERO_VIDEO_SRC}
        eyebrow="Reinigungsfirma · Zürich"
        title="Sauberkeit, auf die Sie sich verlassen können."
        subtitle="Reinigungsdienst und Seniorenservice in Zürich – persönlich, zuverlässig und seit 2011 mit Erfahrung in Privathaushalten, Seniorenhaushalten und Liegenschaften."
        ctas={[
          { label: "Kostenlose Offerte", href: "/kontakt/" },
          { label: SITE.phone, href: SITE.phoneHref, variant: "secondary" },
        ]}
        trustItems={["Seit 2011", "Region Zuerich", "Persoenlich", "Diskret"]}
      />

      <TrustStrip />

      {/* Unsere Leistungen */}
      <Section
        eyebrow="Unsere Leistungen"
        title="Reinigung mit Sorgfalt – für jeden Bereich"
        subtitle="Vom regelmässigen Putzplan bis zur grossen Räumung: Wir kümmern uns um Ihren Haushalt mit derselben Sorgfalt, mit der wir auch unseren eigenen pflegen würden."
      >
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {HIGHLIGHT_SERVICES.map((service) => (
            <ServiceCard
              key={service.href}
              title={service.title}
              description={service.description}
              href={service.href}
              slug={service.slug}
            />
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <Button href={`${SERVICES_BASE}/`} variant="outline">
            Alle Dienstleistungen ansehen
          </Button>
        </div>
      </Section>

      {/* Warum wir */}
      <Section
        alt
        eyebrow="Warum Senioren-Unterhaltsreinigung?"
        title="Eine Reinigungsfirma, die Vertrauen aufbaut"
        subtitle="Wir sind eine kleine, eingespielte Equipe aus Zürich. Statt grosser Versprechen liefern wir saubere Ergebnisse – verlässlich, persönlich und mit Blick fürs Detail."
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-20">
          <div className="lg:col-span-7">
            <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-3 md:gap-6">
              {ADVANTAGES.map((advantage) => {
                const Icon = advantage.icon;
                return (
                  <div
                    key={advantage.title}
                    className="group flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)]/45 hover:shadow-[var(--shadow-soft)]"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)] transition duration-300 group-hover:scale-105 group-hover:shadow-[0_0_26px_rgba(57,180,61,0.24)]">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <h3 className="font-serif text-[1.15rem] font-semibold text-[var(--color-primary-dark)]">
                      {advantage.title}
                    </h3>
                    <p className="text-[0.95rem] leading-[1.7] text-[var(--color-text-muted)]">
                      {advantage.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[0.95rem] leading-[1.6] text-[var(--color-text)]"
                >
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-light)]">
                    <Check
                      className="h-3 w-3 text-[var(--color-primary)]"
                      strokeWidth={3}
                    />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Button href="/portrait/" variant="primary">
                Mehr über uns
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-muted)] shadow-[var(--shadow-soft)]">
              <Image
                src={IMAGES.seniorService.src}
                alt={IMAGES.seniorService.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* So einfach */}
      <Section
        eyebrow="So einfach geht es"
        title="In drei ruhigen Schritten zum sauberen Zuhause"
        subtitle="Keine komplizierten Verträge. Keine versteckten Kosten. Nur eine ehrliche Beratung und ein Team, das anpackt."
      >
        <ProcessSteps />
      </Section>

      {/* Referenzen */}
      <Section
        alt
        eyebrow="Referenzen"
        title="Wem wir bereits dienen dürfen"
        subtitle="Organisationen, Pflegezentren und Privathaushalte in der Region Zürich vertrauen seit Jahren auf unsere Arbeit."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REFERENCES.slice(0, 6).map((ref) => (
            <article
              key={ref.name + ref.lines[0]}
              className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7"
            >
              <h3 className="font-serif text-[1rem] font-semibold leading-snug text-[var(--color-primary-dark)]">
                {ref.name}
              </h3>
              <div className="mt-3 space-y-1">
                {ref.lines.map((line) => (
                  <p
                    key={line}
                    className="text-[0.88rem] leading-relaxed text-[var(--color-text-muted)]"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href="/referenzen/" variant="secondary">
            Alle Referenzen ansehen
          </Button>
        </div>
      </Section>

      <ContactCta />
    </>
  );
}
