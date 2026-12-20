import type { ProjectImage } from "../../data/projectMeta";
import { ResponsiveImage } from "../ui/ResponsiveImage";
import styles from "./CaseStudy.module.css";

/** Project artifacts with captions. Each opens full size in a new tab. */
export function Gallery({ images }: { images: ProjectImage[] }) {
  return (
    <ul className={styles.gallery}>
      {images.map((img, i) => (
        <li key={img.webpBase} className={i === 0 ? styles.galleryLead : undefined}>
          <figure className={styles.figure}>
            <a
              href={`${img.webpBase}-1600.webp`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.figureLink}
            >
              <ResponsiveImage
                image={img}
                sizes={i === 0 ? "(min-width: 64rem) 58vw, 100vw" : "(min-width: 64rem) 29vw, 100vw"}
              />
              <span className="visually-hidden"> (open full size in a new tab)</span>
            </a>
            {img.caption && (
              <figcaption className="mono">
                Fig. {i + 1} — {img.caption}
              </figcaption>
            )}
          </figure>
        </li>
      ))}
    </ul>
  );
}
