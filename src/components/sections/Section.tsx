import { type ReactNode } from "react";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  alt?: boolean;
  narrow?: boolean;
  centered?: boolean;
}

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  alt,
  narrow,
  centered,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative ${
        alt ? "bg-[var(--color-surface-soft)]" : "bg-[var(--color-bg)]"
      } py-20 sm:py-28 lg:py-32 ${className}`}
    >
      <div className={`site-container ${narrow ? "max-w-3xl" : ""}`}>
        {(eyebrow || title || subtitle) && (
          <header
            className={`mb-14 sm:mb-20 ${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}
          >
            {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
            {title && (
              <h2 className="text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold tracking-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-5 text-[1.05rem] leading-[1.7] text-[var(--color-text-muted)] sm:text-[1.125rem]">
                {subtitle}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
