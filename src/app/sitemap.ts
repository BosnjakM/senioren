import type { MetadataRoute } from "next";
import { SITE, SERVICES_BASE } from "@/content/site";
import { ALL_SERVICE_SLUGS } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.domain;

  const staticPages = [
    "",
    "/reinigungsfirma/",
    "/referenzen/",
    "/kontakt/",
    "/umzugsreinigung/",
    `${SERVICES_BASE}/`,
  ];

  const servicePages = ALL_SERVICE_SLUGS.map(
    (slug) => `${SERVICES_BASE}/${slug}/`
  );

  return [...staticPages, ...servicePages].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.includes("dienstleistungen") ? 0.8 : 0.7,
  }));
}
