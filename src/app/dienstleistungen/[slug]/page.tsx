import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_SERVICE_SLUGS, getService } from "@/content/services";
import type { ServiceSlug } from "@/content/site";
import { ServicePageTemplate } from "@/components/pages/ServicePageTemplate";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.metaTitle.replace(" | Senioren-Unterhaltsreinigung GmbH", ""),
    description: service.metaDescription,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service || !ALL_SERVICE_SLUGS.includes(slug as ServiceSlug)) {
    notFound();
  }

  return <ServicePageTemplate service={service} />;
}
