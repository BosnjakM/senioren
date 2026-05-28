import { SITE } from "@/content/site";

export function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "CleaningService"],
    name: SITE.name,
    url: SITE.domain,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: "Zürich",
      postalCode: "8045",
      addressCountry: "CH",
    },
    areaServed: {
      "@type": "State",
      name: "Kanton Zürich",
    },
    description:
      "Reinigungsfirma mit Fokus auf Seniorenservice, Unterhaltsreinigung, Haushaltshilfe, Umzugsreinigung, Räumung und Gebäudereinigung in Zürich und Umgebung.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
