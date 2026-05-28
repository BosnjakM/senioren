export const SITE = {
  name: "Senioren-Unterhaltsreinigung GmbH",
  shortName: "Senioren-Unterhaltsreinigung",
  domain: "https://senioren-unterhaltsreinigung.ch",
  phone: "044 830 43 33",
  phoneHref: "tel:+41448304333",
  fax: "044 830 43 35",
  email: "info@senioren-unterhaltsreinigung.ch",
  address: {
    company: "Senioren-Unterhaltsreinigung GmbH",
    street: "Uetlibergstrasse 262",
    city: "CH-8045 Zürich",
    full: "Senioren-Unterhaltsreinigung GmbH, Uetlibergstrasse 262, CH-8045 Zürich",
  },
  mapEmbed:
    "https://maps.google.com/maps?q=Senioren%20Unterhaltsreinigung%20GmbH%2C%20Uetlibergstrasse%20262%2C%20CH-8045%20Z%C3%BCrich&t=m&z=14&output=embed&iwloc=near",
} as const;

export const ZURICH_AREAS =
  "Affoltern, Albisrieden, Altstetten, Alt. Wiedikon, City, Enge, Escher Wyss, Flutern, Friesenberg, Gewerbeschule, Hard, Hirslanden, Hirzenbach, Hochschulen, Höngg, Hottingen, Langstrasse, Leimbach, Lindenhof, Mühlebach, Oberstrass, Oerlikon, Rathaus, Saatlen, Schwamendingen-Mitte, Seebach, Seefeld, Sihlfeld, Unterstrass, Weinegg, Werd, Wipkingen, Witikon, Wollishofen und Zürich";

export const LOCAL_REGIONS =
  "Zürich, Wollishofen, Rüschlikon, Kilchberg und Adliswil";

export const SERVICES_BASE =
  "/zuerich-wollishofen-rueschlikon-kilchberg-adliswil/dienstleistungen";

export type ServiceSlug =
  | "seniorenservice"
  | "unterhaltsreinigung"
  | "wohnungsreinigung"
  | "gebaeudereinigung"
  | "fensterreinigung"
  | "haushaltshilfe"
  | "raeumung"
  | "entruempelung"
  | "umzug"
  | "teppichreinigung"
  | "fruehlingsputz"
  | "grundreinigung"
  | "reinigungsarbeiten";

export interface NavService {
  label: string;
  slug: ServiceSlug;
  href?: string;
}

export const NAV_SERVICES: NavService[] = [
  { label: "Seniorenservice", slug: "seniorenservice" },
  { label: "Unterhaltsreinigung", slug: "unterhaltsreinigung" },
  { label: "Wohnungsreinigung", slug: "wohnungsreinigung" },
  { label: "Gebäudereinigung", slug: "gebaeudereinigung" },
  { label: "Fensterreinigung", slug: "fensterreinigung" },
  { label: "Umzugsreinigung", slug: "umzug", href: "/umzugsreinigung/" },
  { label: "Haushaltshilfe", slug: "haushaltshilfe" },
  { label: "Räumung", slug: "raeumung" },
  { label: "Entrümpelung", slug: "entruempelung" },
  { label: "Umzug", slug: "umzug" },
  { label: "Teppichreinigung", slug: "teppichreinigung" },
  { label: "Frühlingsputz", slug: "fruehlingsputz" },
  { label: "Grundreinigung", slug: "grundreinigung" },
  { label: "Reinigungsarbeiten", slug: "reinigungsarbeiten" },
];

export function serviceHref(slug: ServiceSlug): string {
  return `${SERVICES_BASE}/${slug}/`;
}
