import type { Metadata } from "next";
import { SITE } from "@/data/site";

type PageMeta = {
  title: string;
  description: string;
  path?: string;
};

/** Build per-page metadata with consistent Open Graph + Twitter cards. */
export function pageMetadata({ title, description, path = "" }: PageMeta): Metadata {
  const url = `${SITE.url}${path}`;
  const fullTitle = path === "" ? `${SITE.name} · ${SITE.tagline}` : `${title} · ${SITE.name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description,
      siteName: SITE.name,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${SITE.name} · ${SITE.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og-image.png"],
    },
  };
}
