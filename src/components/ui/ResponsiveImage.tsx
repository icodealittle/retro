import type { ProjectImage } from "../../data/projectData";

interface ResponsiveImageProps {
  image: ProjectImage;
  /** CSS sizes hint for the browser's source choice. */
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/** WebP at two widths with the original asset as fallback. Lazy by default. */
export function ResponsiveImage({
  image,
  sizes = "(min-width: 64rem) 60vw, 100vw",
  priority = false,
  className,
}: ResponsiveImageProps) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${image.webpBase}-800.webp 800w, ${image.webpBase}-1600.webp 1600w`}
        sizes={sizes}
      />
      <img
        src={image.fallback}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
