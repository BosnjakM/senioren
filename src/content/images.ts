/** Lokale Pexels-Fotos – Credits in PROJECT_NOTES.md */
export type SiteImage = {
  src: string;
  alt: string;
  credit?: string;
};

export const IMAGES = {
  hero: {
    src: "/images/hero-home.jpg",
    alt: "Helles, gepflegtes Wohnzimmer – sauber und einladend",
  },
  welcome: {
    src: "/images/welcome-cleaning.jpg",
    alt: "Professionelle Reinigung im Haushalt",
  },
  seniorService: {
    src: "/images/senior-service.jpg",
    alt: "Betreuung und Unterstützung für Senioren zuhause",
  },
  team: {
    src: "/images/team-cleaning.jpg",
    alt: "Reinigungsteam bei der Arbeit im Haushalt",
  },
  contact: {
    src: "/images/contact-team.jpg",
    alt: "Freundliche Beratung und persönlicher Kontakt",
  },
  reinigungsfirma: {
    src: "/images/reinigungsfirma.jpg",
    alt: "Gründliche Haushaltsreinigung mit Sorgfalt",
  },
  umzug: {
    src: "/images/moving-clean.jpg",
    alt: "Umzugsreinigung – leere, gereinigte Wohnung",
  },
  servicesHero: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Dienstleistungen-3.jpg",
    alt: "Professionelle Reinigungsarbeiten im Haushalt",
  },
  servicesIntro: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Unterhaltsreinigung-bei-Privatpersonen-9-1024x768.jpg",
    alt: "Sorgfältige Reinigung in einem Privathaushalt",
  },
} as const satisfies Record<string, SiteImage>;

export const SERVICE_IMAGES: Record<string, SiteImage> = {
  seniorenservice: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Seniorenservice-3.jpg",
    alt: "Seniorenservice und Unterstützung im Alltag",
  },
  unterhaltsreinigung: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Unterhaltsreinigung-bei-Privatpersonen-9-1024x768.jpg",
    alt: "Regelmässige Unterhaltsreinigung im Haushalt",
  },
  wohnungsreinigung: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Wohnungsreinigung-1024x683-2.jpg",
    alt: "Gründliche Wohnungsreinigung",
  },
  gebaeudereinigung: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Unterhaltsreinigung-bei-Privatpersonen-11-1024x768.jpg",
    alt: "Gebäudereinigung für Büros und Liegenschaften",
  },
  fensterreinigung: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Unterhaltsreinigung-bei-Privatpersonen-4-768x1024.jpg",
    alt: "Professionelle Fensterreinigung",
  },
  umzugsreinigung: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Umzugsreinigung.jpg",
    alt: "Umzugsreinigung und Endreinigung",
  },
  haushaltshilfe: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Unterhaltsreinigung-bei-Privatpersonen-8-1024x768.jpg",
    alt: "Haushaltshilfe für Senioren und Privatkunden",
  },
  raeumung: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Fotolia_86852900_M.jpg",
    alt: "Räumung und Haushaltsauflösung",
  },
  entruempelung: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/entruempelung-1024x681.jpg",
    alt: "Entrümpelung und fachgerechte Entsorgung",
  },
  umzug: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Fotolia_88125511_M.jpg",
    alt: "Umzug und Unterstützung beim Wohnungswechsel",
  },
  teppichreinigung: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Teppichreinigung-3.jpg",
    alt: "Professionelle Teppichreinigung",
  },
  fruehlingsputz: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Grundreinigung-1024x683.jpg",
    alt: "Frühlingsputz für ein helles Zuhause",
  },
  grundreinigung: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Unterhaltsreinigung-bei-Privatpersonen-6-1024x768.jpg",
    alt: "Intensive Grundreinigung",
  },
  reinigungsarbeiten: {
    src: "https://senioren-unterhaltsreinigung.ch/wp-content/uploads/2019/11/Reinigungsarbeiten-2-1024x459.jpg",
    alt: "Umfassende Reinigungsarbeiten",
  },
};

export function getServiceImage(slug: string): SiteImage {
  return SERVICE_IMAGES[slug] ?? IMAGES.welcome;
}
