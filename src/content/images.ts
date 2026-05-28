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
} as const satisfies Record<string, SiteImage>;

export const SERVICE_IMAGES: Record<string, SiteImage> = {
  seniorenservice: IMAGES.seniorService,
  unterhaltsreinigung: IMAGES.welcome,
  wohnungsreinigung: IMAGES.hero,
  gebaeudereinigung: {
    src: "/images/office-clean.jpg",
    alt: "Gebäudereinigung in Büro- und Geschäftsräumen",
  },
  fensterreinigung: {
    src: "/images/window-clean.jpg",
    alt: "Streifenfreie Fensterreinigung mit Blick ins Freie",
  },
  umzugsreinigung: IMAGES.umzug,
  haushaltshilfe: IMAGES.team,
  raeumung: IMAGES.umzug,
  entruempelung: {
    src: "/images/kitchen-clean.jpg",
    alt: "Gründliche Reinigung und Ordnung in der Wohnung",
  },
  umzug: IMAGES.umzug,
  teppichreinigung: {
    src: "/images/carpet-clean.jpg",
    alt: "Sauberer Wohnbereich mit gepflegtem Boden",
  },
  fruehlingsputz: {
    src: "/images/spring-clean.jpg",
    alt: "Frühlingsputz – aufgeräumter, heller Haushalt",
  },
  grundreinigung: IMAGES.welcome,
  reinigungsarbeiten: IMAGES.team,
};

export function getServiceImage(slug: string): SiteImage {
  return SERVICE_IMAGES[slug] ?? IMAGES.welcome;
}
