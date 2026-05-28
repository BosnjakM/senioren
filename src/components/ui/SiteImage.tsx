import Image from "next/image";
import type { SiteImage as SiteImageType } from "@/content/images";

interface SiteImageProps {
  image: SiteImageType;
  priority?: boolean;
  className?: string;
  sizes?: string;
  fill?: boolean;
  aspect?: "video" | "square" | "portrait" | "auto";
}

const aspectClass = {
  video: "aspect-video",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  auto: "",
};

export function SiteImage({
  image,
  priority,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  fill,
  aspect = "video",
}: SiteImageProps) {
  if (fill) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${aspect !== "auto" ? aspectClass[aspect] : ""} ${className}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}
