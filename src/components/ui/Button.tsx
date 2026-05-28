import Link from "next/link";
import { type ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--color-primary)] text-white border border-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] hover:border-[var(--color-primary-hover)]",
  secondary:
    "bg-[var(--color-surface)] text-[var(--color-primary-dark)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
  outline:
    "bg-transparent text-[var(--color-primary-dark)] border border-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)] hover:text-white",
  ghost:
    "bg-transparent text-[var(--color-primary-dark)] border border-transparent hover:text-[var(--color-primary)]",
};

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external,
}: ButtonProps) {
  const base =
    "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[12px] px-7 py-3 text-[0.95rem] font-semibold tracking-[0.005em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

  if (external || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={`${base} ${variants[variant]} ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
