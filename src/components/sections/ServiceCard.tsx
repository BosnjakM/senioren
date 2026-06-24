import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getServiceImage } from "@/content/images";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  slug?: string;
  className?: string;
}

export function ServiceCard({ title, description, href, slug, className = "" }: ServiceCardProps) {
  const image = getServiceImage(slug ?? "");

  return (
    <Link
      href={href}
      className={`group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)]/60 hover:shadow-[var(--shadow-soft)] ${className}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-muted)]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-[1.03]"
        />
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[var(--color-primary)] transition-transform duration-500 group-hover:scale-x-100"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-7 sm:p-8">
        <h3 className="font-serif text-[1.3rem] font-semibold leading-[1.2] text-[var(--color-primary-dark)] sm:text-[1.4rem]">
          {title}
        </h3>
        <p className="flex-1 text-[1rem] leading-[1.75] text-[var(--color-text-muted)]">
          {description}
        </p>
        <span className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-[var(--color-primary)] transition-transform duration-200 group-hover:gap-3">
          Mehr erfahren
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
