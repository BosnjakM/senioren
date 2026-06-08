import Image from "next/image";
import { Button } from "@/components/ui/Button";
import type { SiteImage } from "@/content/images";
import { type ReactNode } from "react";

interface HeroProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  compact?: boolean;
  image?: SiteImage;
  videoSrc?: string;
  eyebrow?: string;
  ctas?: { label: string; href: string; variant?: "primary" | "secondary" | "outline" }[];
  trustItems?: string[];
}

export function Hero({
  title,
  subtitle,
  children,
  compact,
  image,
  videoSrc,
  eyebrow,
  ctas,
  trustItems,
}: HeroProps) {
  if (image && videoSrc && !compact) {
    return (
      <section className="relative min-h-[calc(100svh-88px)] overflow-hidden bg-[var(--color-primary-dark)]">
        <Image
          src={image.src}
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          aria-hidden
        />
        <video
          className="absolute inset-0 h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={image.src}
          aria-label="Reinigungsfirma in Zürich - Video"
        >
          <source src={videoSrc} />
          Ihr Browser unterstützt das Video nicht.
        </video>
        <div className="site-container relative flex min-h-[calc(100svh-88px)] items-center py-14 sm:py-16 lg:py-20">
          <div className="hero-copy max-w-3xl">
            {eyebrow && (
              <p className="eyebrow mb-7 text-[var(--color-primary)] before:bg-[var(--color-primary)]">
                {eyebrow}
              </p>
            )}

            <h1 className="hero-title max-w-4xl text-[clamp(2.65rem,6vw,5.9rem)] font-bold leading-[0.98] tracking-tight text-white [text-shadow:0_3px_18px_rgba(0,0,0,0.55),0_1px_2px_rgba(0,0,0,0.45)]">
              {title}
            </h1>

            {subtitle && (
              <p className="mt-7 max-w-2xl text-[1.08rem] font-medium leading-[1.75] text-white sm:text-[1.22rem] [text-shadow:0_2px_12px_rgba(0,0,0,0.6),0_1px_2px_rgba(0,0,0,0.45)]">
                {subtitle}
              </p>
            )}

            {ctas && ctas.length > 0 && (
              <div className="hero-actions mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                {ctas.map((cta) => (
                  <Button
                    key={cta.href + cta.label}
                    href={cta.href}
                    variant={cta.variant ?? "primary"}
                    className="w-full sm:w-auto"
                  >
                    {cta.label}
                  </Button>
                ))}
              </div>
            )}

            {trustItems && trustItems.length > 0 && (
              <ul className="hero-proof mt-11 flex flex-wrap items-center gap-x-5 gap-y-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white">
                {trustItems.map((item, index) => (
                  <li key={item} className="flex items-center gap-3">
                    <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-primary)] shadow-[0_0_18px_rgba(57,180,61,0.75)]" />
                    <span>{item}</span>
                    {index < trustItems.length - 1 && (
                      <span aria-hidden className="ml-3 hidden text-white/50 sm:inline">
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {children && <div className="mt-10">{children}</div>}
          </div>
        </div>
      </section>
    );
  }

  if (image && !compact) {
    return (
      <section className="relative overflow-hidden bg-[var(--color-bg)]">
        <div className="site-container pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            {/* Text column */}
            <div className="lg:col-span-6 lg:pt-4 xl:col-span-5 xl:pt-6">
              {eyebrow && <p className="eyebrow mb-7">{eyebrow}</p>}

              <h1 className="text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold tracking-tight text-[var(--color-primary-dark)]">
                {title}
              </h1>

              {subtitle && (
                <p className="mt-7 max-w-xl text-[1.125rem] leading-[1.7] text-[var(--color-text-muted)] sm:text-[1.2rem]">
                  {subtitle}
                </p>
              )}

              {ctas && ctas.length > 0 && (
                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  {ctas.map((cta) => (
                    <Button
                      key={cta.href + cta.label}
                      href={cta.href}
                      variant={cta.variant ?? "primary"}
                      className="w-full sm:w-auto"
                    >
                      {cta.label}
                    </Button>
                  ))}
                </div>
              )}

              {trustItems && trustItems.length > 0 && (
                <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.85rem] font-medium text-[var(--color-text-muted)]">
                  {trustItems.map((item, index) => (
                    <li key={item} className="flex items-center gap-3">
                      <span
                        aria-hidden
                        className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]"
                      />
                      <span>{item}</span>
                      {index < trustItems.length - 1 && (
                        <span aria-hidden className="ml-3 hidden text-[var(--color-stone)] sm:inline">
                          ·
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {children && <div className="mt-10">{children}</div>}
            </div>

            {/* Visual column */}
            <div className="lg:col-span-6 xl:col-span-7">
              <div className="relative">
                {/* Soft accent behind the video frame */}
                <div
                  aria-hidden
                  className="absolute -left-4 -top-4 h-24 w-24 rounded-[var(--radius-lg)] bg-[var(--color-primary-light)] sm:-left-6 sm:-top-6 sm:h-32 sm:w-32"
                />
                <div
                  aria-hidden
                  className="absolute -bottom-4 -right-4 h-20 w-20 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-soft)] sm:-bottom-6 sm:-right-6 sm:h-28 sm:w-28"
                />

                <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-primary-dark)] shadow-[var(--shadow-hero)] sm:aspect-[16/10] lg:aspect-[5/4]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                  {videoSrc && (
                    <video
                      className="absolute inset-0 h-full w-full object-cover object-center"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      poster={image.src}
                      aria-label="Reinigungsfirma in Zürich – Video"
                    >
                      <source src={videoSrc} type="video/mp4" />
                      Ihr Browser unterstützt das Video nicht.
                    </video>
                  )}
                  {/* Sehr dezenter Tonwert für ruhigere Wirkung */}
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-[rgba(57,180,61,0.18)] via-transparent to-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Kompakte Variante für Unterseiten
  const hasImage = image && compact;

  return (
    <section
      className={`relative overflow-hidden border-b border-[var(--color-border)] ${
        hasImage ? "" : "bg-[var(--color-muted)]"
      }`}
    >
      {hasImage && (
        <>
          <Image
            src={image.src}
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
            aria-hidden
          />
          {/* Helles Overlay – Bild bleibt sichtbar, Text bleibt lesbar */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-[rgba(248,246,241,0.96)] via-[rgba(248,246,241,0.88)] to-[rgba(248,246,241,0.5)]"
          />
        </>
      )}
      <div className={`site-container relative ${compact ? "py-10 sm:py-14" : ""}`}>
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)]">
              {eyebrow}
            </p>
          )}
          <h1
            className={`font-bold ${
              compact ? "text-3xl sm:text-4xl" : "text-[2.4rem] sm:text-5xl lg:text-[3.25rem]"
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-lg leading-relaxed text-[var(--color-text-muted)] sm:text-xl">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-6">{children}</div>}
          {ctas && ctas.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {ctas.map((cta) => (
                <Button
                  key={cta.href + cta.label}
                  href={cta.href}
                  variant={cta.variant ?? "primary"}
                >
                  {cta.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
