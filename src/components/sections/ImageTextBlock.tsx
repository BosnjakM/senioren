import Image from "next/image";
import type { SiteImage as SiteImageType } from "@/content/images";
import { type ReactNode } from "react";

interface ImageTextBlockProps {
  image: SiteImageType;
  imagePosition?: "left" | "right";
  children: ReactNode;
  className?: string;
}

export function ImageTextBlock({
  image,
  imagePosition = "right",
  children,
  className = "",
}: ImageTextBlockProps) {
  return (
    <div
      className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${className}`}
    >
      <div className={imagePosition === "right" ? "lg:order-1" : "lg:order-2"}>
        {children}
      </div>
      <div
        className={`relative ${imagePosition === "right" ? "lg:order-2" : "lg:order-1"}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-muted)] shadow-[var(--shadow-soft)]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
