import { useEffect } from "react";

const SITE_ORIGIN = "https://kaaryen.pages.dev";

interface PageMetaProps {
  title: string;
  description: string;
  path?: "/" | "/about" | "/services" | "/projects" | "/contact";
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string | null) {
  const existing = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    existing?.remove();
    return;
  }
  if (existing) {
    existing.setAttribute("href", href);
    return;
  }
  const link = document.createElement("link");
  link.setAttribute("rel", "canonical");
  link.setAttribute("href", href);
  document.head.appendChild(link);
}

/** Updates document title, canonical link, robots, and Open Graph / Twitter metadata per route. */
export function usePageMeta({ title, description, path }: PageMetaProps) {
  useEffect(() => {
    const canonicalUrl = path ? `${SITE_ORIGIN}${path === "/" ? "/" : path}` : null;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", "index, follow");
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);

    upsertCanonical(canonicalUrl);
    if (canonicalUrl) {
      upsertMeta("property", "og:url", canonicalUrl);
    }
  }, [title, description, path]);
}
