import { useEffect } from "react";

const SITE = "Alex Chea";
const DEFAULT_DESCRIPTION =
  "Alex Chea is a multidisciplinary researcher, designer, and engineer working at the intersection of human-centered AI, product innovation, and complex systems.";

function setMeta(selector: string, attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Sets a unique title, description and Open Graph tags per route.
 * Client-side only: crawlers that do not run JavaScript will see the
 * defaults in index.html.
 */
export function usePageMeta(title?: string, description: string = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    const full = title ? `${title} · ${SITE}` : `${SITE} · Research, Design & Engineering`;
    document.title = full;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", full);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
  }, [title, description]);
}
