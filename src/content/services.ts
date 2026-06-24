import type { ServiceSlug } from "./site";

export interface ServicePage {
  slug: ServiceSlug;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  sections: { heading?: string; paragraphs: string[] }[];
  benefits?: string[];
  listItems?: string[];
  relatedSlugs?: ServiceSlug[];
  tone?: "default" | "senior" | "conversion";
}

export const SERVICE_OVERVIEW_CARDS: {
  slug: ServiceSlug;
  title: string;
  description: string;
  href: string;
}[] = [
  {
    slug: "seniorenservice",
    title: "Seniorenservice",
    description:
      "Spezialisiert auf Unterhaltsreinigung von Seniorenhaushalten – inklusive Fensterreinigung, Teppichreinigung und unterstützenden Aufgaben.",
    href: "/dienstleistungen/seniorenservice/",
  },
  {
    slug: "unterhaltsreinigung",
    title: "Unterhaltsreinigung",
    description:
      "Regelmässige Reinigung Ihrer Wohnung oder Ihres Hauses – flexibel nach Bedarf oder mit festem Putzplan.",
    href: "/dienstleistungen/unterhaltsreinigung/",
  },
  {
    slug: "wohnungsreinigung",
    title: "Wohnungsreinigung",
    description:
      "Gründliche Reinigung nach Ihren Wünschen – von Staubwischen bis Frühlingsputz, mit professionellem Equipment.",
    href: "/dienstleistungen/wohnungsreinigung/",
  },
  {
    slug: "gebaeudereinigung",
    title: "Gebäudereinigung",
    description:
      "Reinigung von Büros, Geschäften und Treppenhäusern – mit Kenntnis aktueller Hygienestandards.",
    href: "/dienstleistungen/gebaeudereinigung/",
  },
  {
    slug: "fensterreinigung",
    title: "Fensterreinigung",
    description:
      "Streifenfreie Reinigung von Fenstern, Rahmen, Rollläden und Lamellenstoren.",
    href: "/dienstleistungen/fensterreinigung/",
  },
  {
    slug: "umzugsreinigung",
    title: "Umzugsreinigung",
    description:
      "Professionelle Endreinigung bei Umzug – mit Übergabegarantie und Erfahrung in der Abnahme durch Vermieter.",
    href: "/dienstleistungen/umzugsreinigung/",
  },
  {
    slug: "haushaltshilfe",
    title: "Haushaltshilfe",
    description:
      "Unterstützung im Alltag für Senioren, Alleinerziehende und Berufstätige – zuverlässig und persönlich.",
    href: "/dienstleistungen/haushaltshilfe/",
  },
  {
    slug: "raeumung",
    title: "Räumung",
    description:
      "Diskrete Wohnungs- und Haushaltsauflösungen – schnell, zuverlässig und mit qualifiziertem Personal.",
    href: "/dienstleistungen/raeumung/",
  },
  {
    slug: "entruempelung",
    title: "Entrümpelung",
    description:
      "Entrümpelung mit fachgerechter Entsorgung – inklusive Besichtigung und Kostenvoranschlag.",
    href: "/dienstleistungen/entruempelung/",
  },
  {
    slug: "umzug",
    title: "Umzug",
    description:
      "Umzugshilfe inklusive Möbeltransport, Räumung und Umzugsreinigung mit Übergabegarantie.",
    href: "/dienstleistungen/umzug/",
  },
  {
    slug: "teppichreinigung",
    title: "Teppichreinigung",
    description:
      "Tiefenreinigung von Teppichen mit professionellen Geräten und umweltfreundlichen Mitteln.",
    href: "/dienstleistungen/teppichreinigung/",
  },
  {
    slug: "fruehlingsputz",
    title: "Frühlingsputz",
    description:
      "Gründliche Frühjahrsreinigung für Wohnungen, Häuser und Geschäfte – schonend und hygienisch.",
    href: "/dienstleistungen/fruehlingsputz/",
  },
  {
    slug: "grundreinigung",
    title: "Grundreinigung",
    description:
      "Intensive Reinigung schwer zugänglicher Stellen – inklusive Teppich-, Fenster- und Aussenbereich.",
    href: "/dienstleistungen/grundreinigung/",
  },
  {
    slug: "reinigungsarbeiten",
    title: "Reinigungsarbeiten",
    description:
      "Umfassende Reinigungsarbeiten für Privatpersonen, Senioren und Organisationen im Kanton Zürich.",
    href: "/dienstleistungen/reinigungsarbeiten/",
  },
];

export interface ServiceGroup {
  title: string;
  description: string;
  items: {
    slug: ServiceSlug;
    title: string;
    description: string;
    href: string;
  }[];
}

function card(slug: ServiceSlug) {
  const service = SERVICE_OVERVIEW_CARDS.find((item) => item.slug === slug);
  if (!service) {
    throw new Error(`Missing service card for ${slug}`);
  }
  return service;
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    title: "Reinigung zuhause",
    description:
      "Regelmässige und einmalige Reinigungen für Wohnung, Haus und einzelne Bereiche.",
    items: [
      card("unterhaltsreinigung"),
      card("wohnungsreinigung"),
      card("grundreinigung"),
      card("fruehlingsputz"),
      card("fensterreinigung"),
      card("teppichreinigung"),
    ],
  },
  {
    title: "Senioren & Haushalt",
    description:
      "Persönliche Unterstützung im Alltag, diskret und mit Verständnis für Seniorenhaushalte.",
    items: [card("seniorenservice"), card("haushaltshilfe")],
  },
  {
    title: "Umzug & Räumung",
    description:
      "Entlastung bei Wohnungswechsel, Haushaltsauflösung und fachgerechter Entsorgung.",
    items: [card("umzugsreinigung"), card("umzug"), card("raeumung"), card("entruempelung")],
  },
  {
    title: "Für Liegenschaften",
    description:
      "Saubere Büros, Treppenhäuser, Praxen und regelmässige Arbeiten für Verwaltungen.",
    items: [card("gebaeudereinigung"), card("reinigungsarbeiten")],
  },
];

export const SERVICES: Record<ServiceSlug, ServicePage> = {
  seniorenservice: {
    slug: "seniorenservice",
    title: "Seniorenservice",
    metaTitle: "Seniorenservice Zürich | Senioren-Unterhaltsreinigung GmbH",
    metaDescription:
      "Fürsorglicher Seniorenservice für Haushalt und Reinigung in Zürich und Umgebung. Diskret, persönlich und flexibel – für Senioren und Angehörige.",
    tone: "senior",
    intro:
      "Daheim ist es am schönsten – doch mit zunehmendem Alter oder körperlichen Einschränkungen wird der eigene Haushalt oft zur Belastung. Unser Seniorenservice unterstützt Sie und Ihre Angehörigen mit fürsorglicher Betreuung im Alltag.",
    sections: [
      {
        paragraphs: [
          "Unser Angebot richtet sich an Menschen, denen es aufgrund des fortgeschrittenen Alters oder körperlicher Einschränkungen zunehmend schwerer fällt, den eigenen Haushalt sauber zu halten. Unsere freundlichen und geschulten Mitarbeiter übernehmen die fürsorgliche Rundumbetreuung und sorgen dafür, dass pflege- und hilfsbedürftige Menschen einen gepflegten Alltag im Haushalt geniessen können.",
        ],
      },
      {
        heading: "Steigende Lebensqualität dank neuem Glanz",
        paragraphs: [
          "Mit zunehmendem Alter wird es schwerer, alltägliche Haushaltsaufgaben allein zu bewältigen. Regale verstauben, Badwände verkalken, Fenster verlieren ihren Glanz – und ein ungepflegter Haushalt wirkt sich besonders im Alter negativ auf das Wohlbefinden aus.",
          "Wir haben uns das Ziel gesetzt, Ihrem Haushalt neuen Glanz zu verleihen. Von der Reinigung der Dachkammer über die Säuberung der Wohnzimmereinrichtung bis zur Entrümpelung nutzloser Gegenstände erhalten Sie volle Unterstützung in allen Reinigungsarbeiten.",
        ],
      },
      {
        heading: "Flexible Dienstleistungsangebote",
        paragraphs: [
          "Jeder Haushalt ist so individuell wie die Menschen, die darin wohnen. Deshalb gestalten wir unser Angebot flexibel – unabhängig davon, ob Sie in Zürich oder in den umliegenden Ortschaften wohnhaft sind.",
          "Sowohl die Art der Reinigung als auch der zeitliche Umfang werden auf Ihre Bedürfnisse angepasst. Ob einzelne Räume entrümpeln oder die gesamte Wohnung professionell reinigen lassen – wir sind gerne für Sie da. Die Reinigung kann auf mehrere Tage verteilt oder termingerecht an einem Tag durchgeführt werden.",
        ],
      },
    ],
    benefits: [
      "Einfühlsame, geschulte Mitarbeiter",
      "Flexible Termine und Leistungsumfang",
      "Unterstützung für Senioren und Angehörige",
      "Breites Leistungsspektrum im Haushalt",
    ],
    relatedSlugs: ["haushaltshilfe", "unterhaltsreinigung", "wohnungsreinigung", "entruempelung"],
  },
  unterhaltsreinigung: {
    slug: "unterhaltsreinigung",
    title: "Unterhaltsreinigung",
    metaTitle: "Unterhaltsreinigung Zürich | Senioren-Unterhaltsreinigung GmbH",
    metaDescription:
      "Zuverlässige Unterhaltsreinigung im Kanton Zürich. Regelmässig oder nach Bedarf – gründlich, flexibel und mit professionellem Equipment.",
    intro:
      "Die Senioren-Unterhaltsreinigung GmbH – gründlich, umfangreich und zuverlässig. Unsere Mitarbeiter sind in Unterhalts-, Gebäude- und Fensterreinigung bestens ausgebildet und bringen alle notwendigen Geräte mit.",
    sections: [
      {
        heading: "Höchste Qualität dank hochwertiger Ausstattung",
        paragraphs: [
          "Im gesamten Kanton Zürich kümmern wir uns um Ihre Hygienebedürfnisse. Unsere Unterhaltsreinigung umfasst Wohn- und Schlafräume sowie alle Nasszellen: Wir entstauben Oberflächen, übernehmen den Abwasch in der Küche, reinigen Kochherd und Küchenkombination. Im Bad kümmern wir uns um WC, Dusche und Armaturen – mit modernstem Equipment und professioneller Bodenpflege.",
        ],
      },
      {
        heading: "Wir kommen so oft Sie wollen",
        paragraphs: [
          "In welchen Zeitabständen wir die Unterhaltsreinigung durchführen, entscheiden Sie. Wir erstellen keinen Zwangvertrag – entweder arbeiten wir einen regelmässigen Jahresplan aus, oder Sie vereinbaren jeden Termin nach Bedarf.",
        ],
      },
      {
        heading: "Ein Anruf Ihrerseits genügt",
        paragraphs: [
          "Ihre Anwesenheit während der Arbeit ist willkommen, aber nicht nötig. Unsere vertrauensvollen Mitarbeiter reinigen diskret und zuverlässig – mit stets grosser Sorgfalt.",
        ],
      },
      {
        heading: "Grundreinigung und vieles mehr",
        paragraphs: [
          "Eine Grundreinigung umfasst sehr gründliche Arbeiten: Rillen, Ecken und hartnäckige Verschmutzungen, Teppich- und Fensterreinigung. Gerne entwickeln wir mit Ihnen einen Putzplan. Bei Bedarf räumen wir Schränke aus und reinigen diese, reinigen Matratzen oder waschen Vorhänge.",
        ],
      },
    ],
    relatedSlugs: ["grundreinigung", "wohnungsreinigung", "fensterreinigung"],
  },
  wohnungsreinigung: {
    slug: "wohnungsreinigung",
    title: "Wohnungsreinigung",
    metaTitle: "Wohnungsreinigung Zürich | Senioren-Unterhaltsreinigung GmbH",
    metaDescription:
      "Professionelle Wohnungsreinigung für Senioren und Privatkunden in Zürich. Diskret, zuverlässig – mit eigenem Equipment und flexiblen Terminen.",
    intro:
      "Saugen, Staubwischen oder Fensterputzen werden mit dem Alter oft zur Herausforderung. Unser diskreter, zuverlässiger Service bringt motivierte Fachkräfte zum gewünschten Termin – mit allen professionellen Geräten und Reinigungsmitteln.",
    sections: [
      {
        heading: "Haushaltshilfe und Fensterreinigung nach Bedarf",
        paragraphs: [
          "Sie bestimmen, was wann und wie oft gereinigt wird. Ob Teppich saugen, Boden wischen, Fenster putzen oder Staub entfernen – praktisch keine Hausarbeit, die wir nicht übernehmen. Selbstverständlich auch der komplette Frühlingsputz.",
        ],
      },
      {
        heading: "Glasreinigung und Teppichreinigung nach Bedarf",
        paragraphs: [
          "Parkett, Laminat, Steinfliesen oder Teppich: Wir bringen jeden Bodenbelag zuverlässig auf Vordermann. Die Fensterreinigung erfolgt schlierenfrei inklusive Rahmen, Fensterbänken, Rollläden und Kleinteilen. Für Wohn- und Schlafräume bieten wir massgeschneiderte Pakete – inklusive optionaler Schrank- und Bettreinigung.",
        ],
      },
      {
        heading: "Grundreinigung von Küche und Bad",
        paragraphs: [
          "In der Küche reinigen wir Geräte und Kästen, übernehmen Entkalkung, Enteisung, Entfettung des Dampfabzugs oder den kompletten Abwasch. Das Badezimmer wird von A bis Z hygienisch gesäubert – Kalk und Verunreinigungen zuverlässig beseitigt.",
        ],
      },
      {
        paragraphs: [
          "Darüber hinaus bieten wir weitere Dienste wie Wandwischen oder Pflege von Holzmöbeln. Sprechen Sie uns an – wir beraten Sie gerne und erstellen einen individuellen Putz- und Kostenplan.",
        ],
      },
    ],
    relatedSlugs: ["unterhaltsreinigung", "fensterreinigung", "fruehlingsputz"],
  },
  gebaeudereinigung: {
    slug: "gebaeudereinigung",
    title: "Gebäudereinigung",
    metaTitle: "Gebäudereinigung Zürich | Senioren-Unterhaltsreinigung GmbH",
    metaDescription:
      "Gebäudereinigung für Büros, Praxen und Geschäfte im Kanton Zürich. Hygienestandards, umweltfreundliche Mittel, flexibel auch ausserhalb der Öffnungszeiten.",
    intro:
      "Jahrelange Erfahrung in Gebäudereinigung und allgemeinen Reinigungsarbeiten – in Zürich und Umgebung. Wir reinigen Firmen, Praxen, Geschäfte und Einrichtungen mit Kenntnis aller Hygienestandards.",
    sections: [
      {
        heading: "Ein kompetentes Team",
        paragraphs: [
          "Neben Gebäudereinigung bieten wir Fenster-, Teppich- und Aussenreinigung. Unsere Mitarbeiter sind gut ausgebildet und besuchen regelmässig Schulungen – nur so gewährleisten wir die hohe Qualität, die uns auszeichnet.",
        ],
      },
      {
        heading: "Unverbindlich Kontakt aufnehmen",
        paragraphs: [
          "Gerne übernehmen wir die regelmässige Reinigung in Ihren Räumlichkeiten. Wir richten uns nach Ihnen und Ihrer Firma – besichtigen die Räume und erstellen eine Offerte. Natürlich erfüllen wir auch individuelle Wünsche.",
        ],
      },
      {
        heading: "Ihre Zufriedenheit ist unser Ansporn",
        paragraphs: [
          "Sie können eine feste Zeit nennen oder uns ausserhalb der Öffnungszeiten beauftragen. Nehmen Sie Kontakt auf – wir machen Ihnen ein unverbindliches Angebot.",
        ],
      },
      {
        heading: "Weitere Dienstleistungen",
        paragraphs: [
          "Neben Gebäudereinigung führen wir Haushaltsreinigungen und Entrümpelungen durch – mit umweltgerechter Entsorgung nach Werkstoffen.",
        ],
      },
    ],
    relatedSlugs: ["fensterreinigung", "unterhaltsreinigung", "reinigungsarbeiten"],
  },
  fensterreinigung: {
    slug: "fensterreinigung",
    title: "Fensterreinigung",
    metaTitle: "Fensterreinigung Zürich | Senioren-Unterhaltsreinigung GmbH",
    metaDescription:
      "Streifenfreie Fensterreinigung im Kanton Zürich. Glas, Rahmen, Rollläden und Lamellen – mit zertifizierten, umweltfreundlichen Reinigungsmitteln.",
    intro:
      "Wir übernehmen sämtliche Reinigungsarbeiten im gesamten Kanton Zürich. Hygiene steht an erster Stelle – in privaten Haushalten wie in Firmen. Für die Fensterreinigung verwenden wir zertifizierte, umweltfreundliche Mittel.",
    sections: [
      {
        heading: "Innovativ und umweltfreundlich",
        paragraphs: [
          "Für die Fensterreinigung bringen wir spezielles Werkzeug mit – auf dem neusten Stand der Technik. Unser Personal ist hochqualifiziert und besucht regelmässig Fortbildungen.",
        ],
      },
      {
        heading: "Das notwendige Equipment",
        paragraphs: [
          "Fensterputzen ist nicht trivial – wir verfügen über die Utensilien und Techniken für rein und streifenfreie Ergebnisse.",
        ],
      },
      {
        heading: "Mit uns behalten Sie den Durchblick",
        paragraphs: [
          "Wir reinigen Ihre Fenster im Handumdrehen – die Scheiben werden nahezu unsichtbar klar. Nehmen Sie Kontakt auf für ein unverbindliches Angebot.",
        ],
      },
      {
        heading: "Zusätzlicher Service bei der Fensterreinigung",
        paragraphs: [
          "Wir putzen Fenster inklusive Rahmen, Fenstersimsen und Fensterläden. Auf Wunsch ölen wir Fensterläden neu ein, reinigen Rollläden oder Lamellenstoren professionell und schonen hochwertiges Holz mit idealen Reinigungsmitteln. Gerne erstellen wir einen Putz- und Kostenplan.",
        ],
      },
      {
        heading: "Grundreinigung",
        paragraphs: [
          "Eine Grundreinigung umfasst sehr gründliche Arbeiten in Rillen, Ecken und hartnäckigen Verschmutzungen – inklusive Teppich- und Fensterreinigung. Gerne entwickeln wir mit Ihnen einen Putzplan. Bei Bedarf räumen wir Schränke aus, reinigen Matratzen oder waschen Vorhänge.",
        ],
      },
    ],
    relatedSlugs: ["wohnungsreinigung", "grundreinigung", "unterhaltsreinigung"],
  },
  haushaltshilfe: {
    slug: "haushaltshilfe",
    title: "Haushaltshilfe",
    metaTitle: "Haushaltshilfe Zürich | Senioren-Unterhaltsreinigung GmbH",
    metaDescription:
      "Haushaltshilfe und Reinigungsservice in Zürich seit 2011. Für Senioren, Alleinerziehende und Berufstätige – flexibel und persönlich.",
    intro:
      "Ein erfolgreiches Team seit 2011: Als die Pro Senectute Kanton Zürich ihr Angebot einstellte, führten drei langjährige Mitarbeiter den Dienst weiter – damit Senioren und Kunden nicht im Stich gelassen werden.",
    sections: [
      {
        heading: "Wir sind für Sie da – egal, wann und wo",
        paragraphs: [
          "Mit zunehmendem Alter nimmt die körperliche Fitness ab. Krankheiten oder Lebensumstände können bestimmte Tätigkeiten unmöglich machen. Genau hier kommen wir ins Spiel – wann und wobei Sie Unterstützung brauchen.",
        ],
      },
      {
        heading: "Wir übernehmen Ihre Reinigungsarbeiten",
        paragraphs: [
          "Unsere Haushaltshilfe hilft vor allem älteren Menschen, wird aber auch von Alleinerziehenden und Berufstätigen geschätzt. Fenster-, Teppichreinigung und alle weiteren Arbeiten – regelmässig oder spontan nach Bedarf.",
        ],
      },
      {
        heading: "Ihre Zufriedenheit liegt uns am Herzen",
        paragraphs: [
          "Unsere Haushaltshilfe umfasst mehr als übliche Reinigung – auch Frühlingsputz oder Entrümpelung. Ihre Abwesenheit während der Reinigung ist kein Problem.",
        ],
      },
      {
        heading: "Individuelle Wünsche",
        paragraphs: [
          "Wir legen Wert auf enge Absprache, um individuellen Bedürfnissen gerecht zu werden. Besonderer Fokus auf Hygiene in Bad und Küche – im gesamten Kanton Zürich.",
        ],
      },
      {
        heading: "Weitere Fachgebiete",
        paragraphs: [
          "Neben Haushaltshilfe: Entrümpelung, Teppich- und Fensterreinigung, Wohnungsreinigung, Räumung, Grund- und Unterhaltsreinigung, Gebäudereinigung, Umzugsreinigung und Frühlingsputz.",
          "Gerne erstellen wir ein kostenloses und unverbindliches Angebot. Bei Haushalten mit Tieren empfehlen wir regelmässige Teppichreinigung.",
        ],
      },
    ],
    relatedSlugs: ["seniorenservice", "unterhaltsreinigung", "fruehlingsputz"],
  },
  raeumung: {
    slug: "raeumung",
    title: "Räumung",
    metaTitle: "Räumung Zürich | Senioren-Unterhaltsreinigung GmbH",
    metaDescription:
      "Diskrete Wohnungs- und Haushaltsräumung in Zürich. Umzug, Endreinigung und Entsorgung – zuverlässig mit qualifiziertem Personal.",
    intro:
      "Sie benötigen eine Räumung Ihrer Wohnung oder eine Umzugsreinigung ohne die richtigen Gerätschaften? Wir von der Senioren-Unterhaltsreinigung GmbH unterstützen Sie bei jedem Anliegen.",
    sections: [
      {
        heading: "Mehr als ein Dienstleister",
        paragraphs: [
          "Der Umzug ins Heim bedeutet für ältere Menschen viel Stress. Auflösung und Räumung sollten in erfahrene Hände – unser Fachbetrieb erledigt alle Arbeiten zuverlässig, schnell und diskret.",
        ],
      },
      {
        heading: "Sie geben den Auftrag, wir machen die Arbeit",
        paragraphs: [
          "Nach persönlicher Besichtigung stellen wir eine Offerte. Danach lehnen Sie sich zurück – Anwesenheit ist nicht nötig.",
        ],
      },
      {
        heading: "Hoch qualifiziertes Team",
        paragraphs: [
          "Wir übernehmen Räumung, bereiten die neue Wohnung vor, führen den Umzug durch, reissen Spannteppiche heraus und entsorgen sie fachgerecht.",
        ],
      },
      {
        heading: "Unsere Leistungen",
        paragraphs: [
          "Räumung, Umzugsreinigung, Teppich- und Spannteppich-Entsorgung, Umzug, Entrümpelung, Teppich-, Fenster- und Wohnungsreinigung, Grund-, Unterhalts- und Gebäudereinigung sowie Frühlingsputz.",
        ],
      },
    ],
    relatedSlugs: ["umzug", "entruempelung", "unterhaltsreinigung"],
  },
  entruempelung: {
    slug: "entruempelung",
    title: "Entrümpelung",
    metaTitle: "Entrümpelung Zürich | Senioren-Unterhaltsreinigung GmbH",
    metaDescription:
      "Entrümpelung für Senioren in Zürich – diskret, schnell und mit fachgerechter Entsorgung. Kostenlose Besichtigung und Kostenvoranschlag.",
    intro:
      "Für ältere Menschen ist Entrümpelung oft eine grosse Herausforderung – von der Entscheidung, was bleibt, bis zur Trennung von Gegenständen. Wir sind auf schnelle, diskrete Entrümpelungen spezialisiert.",
    sections: [
      {
        heading: "Professionelle Entsorgung",
        paragraphs: [
          "Neben der folgenden Grundreinigung kümmern wir uns um Haus- und Sperrmüll – getrennt und in Verwertungsbetriebe gebracht. Auch problematischer Müll wie Farbdosen, Medikamente, Leuchtkörper oder Elektroschrott wird fachmännisch entsorgt.",
          "Gerne machen wir eine kostenlose Besichtigung und besprechen das Vorgehen. Nach Auftragserteilung schaffen wir zeitnah saubere, freie Räume.",
        ],
      },
    ],
    relatedSlugs: ["raeumung", "grundreinigung", "umzug"],
  },
  umzug: {
    slug: "umzug",
    title: "Umzug",
    metaTitle: "Umzugshilfe Zürich | Senioren-Unterhaltsreinigung GmbH",
    metaDescription:
      "Umzugshilfe für Senioren in Zürich – Möbeltransport, Räumung, Entrümpelung und Umzugsreinigung mit Übergabegarantie. Diskret und persönlich.",
    intro:
      "Der Vermieter erwartet eine blitzsaubere Wohnung bei der Schlüsselübergabe – vorher stehen Umzug und Räumung an. Auf unser Know-How können Sie sich verlassen.",
    sections: [
      {
        heading: "Entlastung beim Umzug",
        paragraphs: [
          "Im höheren Alter ist ein Umzug eine grosse Aufgabe. Wir helfen beim Transport der Möbel, beim Aufbau, beim Ein- und Auspacken. Bei Bedarf: Räumung und Umzugsreinigung mit Übergabegarantie.",
        ],
      },
      {
        heading: "Entrümpelung mit Verlass",
        paragraphs: [
          "Vor der Entrümpelung besprechen wir ausführlich, was bleibt und was entsorgt wird. Unser Team arbeitet professionell nach Ihren Vorstellungen.",
        ],
      },
      {
        heading: "Privatsphäre und Umwelt",
        paragraphs: [
          "Wir entsorgen umweltgerecht und nach Werkstoffen getrennt. Bei allen Arbeiten gehen wir zuverlässig und diskret vor – mit Termintreue und Schutz Ihrer Privatsphäre.",
        ],
      },
      {
        heading: "Persönlich und zuverlässig",
        paragraphs: [
          "Rufen Sie uns an für eine Abklärung vor Ort und ein unverbindliches Angebot. Wir stellen uns auf Ihre Bedürfnisse ein und garantieren persönlichen Umgang.",
        ],
      },
    ],
    relatedSlugs: ["umzugsreinigung", "raeumung", "entruempelung"],
  },
  umzugsreinigung: {
    slug: "umzugsreinigung",
    title: "Umzugsreinigung",
    metaTitle: "Umzugsreinigung Zürich mit Übergabegarantie | Senioren-Unterhaltsreinigung GmbH",
    metaDescription:
      "Professionelle Umzugsreinigung für Senioren in Zürich. Endreinigung mit Übergabegarantie, Entrümpelung und fachgerechter Entsorgung - zuverlässig und diskret.",
    tone: "conversion",
    intro:
      "Endreinigung mit Übergabegarantie - damit der Vermieter zufrieden ist und Sie sich auf Ihr neues Zuhause konzentrieren können.",
    sections: [
      {
        heading: "Professionelle Umzugsreinigung",
        paragraphs: [
          "Nach dem Umzug bleibt oft die Reinigung der leeren Wohnung. Wir sorgen schnell und zuverlässig dafür, dass sie dem nächsten Mieter sauber übergeben werden kann.",
          "Die Abnahme durch den Vermieter kennen wir genau - wir reinigen so gründlich, bis er zufrieden ist. Bei jeder Umzugsreinigung gewähren wir eine Übergabegarantie.",
        ],
      },
      {
        heading: "Glasreinigung, Teppichreinigung und Entrümpelung inklusive",
        paragraphs: [
          "Müll und Sperrmüll werden getrennt und fachgerecht entsorgt - auch problematische Stoffe wie Farben, Medikamente oder Elektroschrott.",
          "Sie konzentrieren sich auf Ihr neues Zuhause - wir übernehmen die Endreinigung mit allem notwendigen Equipment.",
        ],
      },
      {
        heading: "Ablauf",
        paragraphs: [
          "Wir starten mit Kontakt und Besichtigung vor Ort, erstellen eine unverbindliche Offerte und führen danach die professionelle Endreinigung aus. Bei der Übergabe stehen wir mit Garantie ein.",
        ],
      },
      {
        heading: "In Zürich übernehmen wir für Sie die Reinigungsarbeiten",
        paragraphs: [
          "Wir sind im gesamten Kanton Zürich unterwegs und unterstützen Sie bei der Umzugsreinigung persönlich, sorgfältig und termingerecht.",
        ],
      },
    ],
    benefits: [
      "Übergabegarantie bei jeder Umzugsreinigung",
      "Kenntnis der Anforderungen bei Endreinigungen",
      "Entrümpelung und fachgerechte Entsorgung",
      "Komplettes Equipment inklusive",
    ],
    relatedSlugs: ["umzug", "raeumung", "entruempelung"],
  },
  teppichreinigung: {
    slug: "teppichreinigung",
    title: "Teppichreinigung",
    metaTitle: "Teppichreinigung Zürich | Senioren-Unterhaltsreinigung GmbH",
    metaDescription:
      "Professionelle Teppichreinigung in Zürich – tiefenreinend gegen Keime, Milben und Schmutz. Umweltfreundliche Mittel, erfahrenes Team.",
    intro:
      "Wir erleichtern älteren Menschen den Alltag – ob Teppichreinigung, Fensterreinigung, Entrümpelung oder Seniorenservice: auf unser Know-How und unsere jahrelange Erfahrung ist Verlass.",
    sections: [
      {
        heading: "Ein Dienstleister der besonderen Art",
        paragraphs: [
          "Wir pflegen eine gesunde Beziehung zu unseren Kunden und erfüllen Reinigungswünsche mit Leidenschaft. Ausschliesslich umweltfreundliche Mittel – unser Personal besucht regelmässig Fortbildungen.",
        ],
      },
      {
        heading: "Gründliche Teppichreinigung",
        paragraphs: [
          "Staubsaugen allein reicht nicht: Keime, Bakterien, Milben und feinster Schmutz bleiben zurück. Mit professionellen Geräten und passenden Mitteln garantieren wir gründliche Hygiene.",
        ],
      },
      {
        heading: "Schluss mit Milben und Bakterien",
        paragraphs: [
          "Seit Jahren in Gebäudereinigung, Haushaltshilfe und Teppichreinigung tätig – mit speziellen Mitteln und Bürsten für jede Textur und idealer Trocknungsvorbereitung.",
        ],
      },
      {
        heading: "Weitere Leistungen",
        paragraphs: [
          "Entrümpelung, Fenster- und Wohnungsreinigung, Räumung, Grund- und Unterhaltsreinigung, Gebäudereinigung, Umzugsreinigung und Frühlingsputz.",
          "Gerne erstellen wir ein kostenloses und unverbindliches Angebot – besonders empfohlen bei Haushalten mit Hunden oder Katzen.",
        ],
      },
    ],
    relatedSlugs: ["unterhaltsreinigung", "wohnungsreinigung", "grundreinigung"],
  },
  fruehlingsputz: {
    slug: "fruehlingsputz",
    title: "Frühlingsputz",
    metaTitle: "Frühlingsputz Zürich | Senioren-Unterhaltsreinigung GmbH",
    metaDescription:
      "Frühlingsputz für Wohnungen und Geschäfte in Zürich. Gründlich, umweltfreundlich und nach höchsten Hygienestandards.",
    intro:
      "Mit zunehmendem Alter oder Krankheit können gewisse Tätigkeiten nicht mehr selbst erledigt werden. Unser Team unterstützt Sie bei jedem hygienischen Bedürfnis – mit Know-How und jahrelanger Erfahrung.",
    sections: [
      {
        heading: "Ihre Wohnung fit für den Frühling",
        paragraphs: [
          "Mit dem Frühlingsbeginn wünschen sich viele eine blitzblanke Wohnung – Firmen und Geschäfte möchten ihre Einrichtung auf Vordermann bringen. Das übernehmen wir gerne.",
        ],
      },
      {
        heading: "Hochwertige, schonende Produkte",
        paragraphs: [
          "Wir verwenden ausschliesslich hochwertige Geräte und umweltfreundliche Reinigungsmittel – damit Einrichtung und Natur geschont werden.",
        ],
      },
      {
        heading: "Höchste Hygiene-Standards",
        paragraphs: [
          "Beim Frühlingsputz empfehlen wir alle Räume gründlich zu prüfen: Küchenschränke ausräumen und reinigen, Fensterreinigung, Abstauben aller Oberflächen und Bodenreinigung.",
        ],
      },
      {
        heading: "Unser Angebot",
        paragraphs: [
          "Neben Frühlingsputz: Seniorenservice, Unterhaltsreinigung, Haushaltshilfe, Grundreinigung, Wohnungsreinigung, Gebäudereinigung, Teppich- und Fensterreinigung, Entrümpelung, Umzug, Räumung, Umzugsreinigung und weitere Reinigungsarbeiten.",
        ],
      },
    ],
    relatedSlugs: ["wohnungsreinigung", "grundreinigung", "fensterreinigung"],
  },
  grundreinigung: {
    slug: "grundreinigung",
    title: "Grundreinigung",
    metaTitle: "Grundreinigung Zürich | Senioren-Unterhaltsreinigung GmbH",
    metaDescription:
      "Gründliche Grundreinigung in Zürich – Ecken, Teppiche, Fenster und Aussenbereiche. Individueller Putzplan nach Ihren Wünschen.",
    intro:
      "Sie können der Senioren-Unterhaltsreinigung GmbH vertrauen – jahrelange Erfahrung in Grundreinigung, Reinigungsarbeiten und Seniorenservice.",
    sections: [
      {
        heading: "Umwelt und Menschen",
        paragraphs: [
          "Wir beachten höchste Hygienestandards und reinigen ausschliesslich mit hocheffizienten, umweltfreundlichen Mitteln.",
        ],
      },
      {
        heading: "Hartnäckige Verschmutzungen",
        paragraphs: [
          "Grundreinigung umfasst Rillen, Ecken und hartnäckige Verschmutzungen – inklusive Teppich- und Fensterreinigung. Gerne entwickeln wir einen Putzplan. Schränke ausräumen, Matratzen reinigen oder Vorhänge waschen – alles möglich.",
        ],
      },
      {
        heading: "Sorgfalt geht vor",
        paragraphs: [
          "Auch Terrasse, Balkon, Garage und Einfahrt können einbezogen werden. Wir arbeiten stets mit grösster Sorgfalt.",
        ],
      },
      {
        heading: "Individuelle Bedürfnisse",
        paragraphs: [
          "Ein gemeinsamer Putzplan spart Zeit und definiert genau Ihre Leistungen – wöchentliche Wohnungsreinigung, einmalige Teppichreinigung oder nur Fensterreinigung.",
        ],
      },
    ],
    listItems: [
      "Seniorenservice",
      "Unterhaltsreinigung",
      "Gebäudereinigung",
      "Wohnungsreinigung",
      "Fensterreinigung",
      "Teppichreinigung",
      "Haushaltshilfe",
      "Frühlingsputz",
      "Entrümpelung",
      "Umzug",
      "Räumung",
      "Umzugsreinigung",
    ],
    relatedSlugs: ["unterhaltsreinigung", "fensterreinigung", "wohnungsreinigung"],
  },
  reinigungsarbeiten: {
    slug: "reinigungsarbeiten",
    title: "Reinigungsarbeiten",
    metaTitle: "Reinigungsarbeiten Zürich | Senioren-Unterhaltsreinigung GmbH",
    metaDescription:
      "Umfassende Reinigungsarbeiten in Zürich für Privatpersonen, Senioren und Organisationen. Flexibel, umweltfreundlich und mit geschultem Team.",
    intro:
      "Wir möchten, dass Sie sich wohl fühlen – und unterstützen Menschen im Alltag. Dabei arbeiten wir mit vielen Firmen und Organisationen zusammen.",
    sections: [
      {
        heading: "Flexibel und individuell",
        paragraphs: [
          "Mit zunehmendem Alter nehmen körperliche Beschwerden zu. Wir stellen uns auf Ihre Bedürfnisse ein und entlasten Sie im Alltag – äusserst flexibel.",
        ],
      },
      {
        heading: "Leistungen im Überblick",
        paragraphs: [
          "Entrümpelung, Teppich- und Fensterreinigung, Wohnungsreinigung, Räumung, Grund- und Unterhaltsreinigung, Gebäudereinigung, Umzugsreinigung und Frühlingsputz – auf Ihre Wünsche abgestimmt.",
        ],
      },
      {
        heading: "Verantwortungsvolles Handeln",
        paragraphs: [
          "Wir arbeiten mit umweltfreundlichen Reinigungsmitteln und trennen Müll nach Werkstoffen.",
        ],
      },
      {
        heading: "Kompetentes Team",
        paragraphs: [
          "Unsere Mitarbeiter sind bestens ausgebildet und besuchen regelmässig Fortbildungen zu Reinigungsarbeiten und Hygienestandards.",
          "Durch unsere Haushaltshilfe erhalten Senioren Unterstützung bei Putzaufgaben und alltäglichen Beschäftigungen – auf Erfahrung und Know-How können Sie verlassen.",
        ],
      },
    ],
    relatedSlugs: ["haushaltshilfe", "unterhaltsreinigung", "gebaeudereinigung"],
  },
};

export function getService(slug: string): ServicePage | undefined {
  return SERVICES[slug as ServiceSlug];
}

export const ALL_SERVICE_SLUGS = Object.keys(SERVICES) as ServiceSlug[];
