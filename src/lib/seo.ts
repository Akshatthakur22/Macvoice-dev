import type { Metadata } from "next";

export const SITE_URL = "https://macvoice.akshatt.in";
export const SITE_NAME = "MacVoice";

/** The site-wide social card (src/app/opengraph-image.tsx). */
export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "MacVoice: talk to any Mac app, typed as you speak.",
};

/** Same entity as the homepage graph, inlined so it resolves on every page. */
export const publisherSchema = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/brand/macvoice-icon-dark-1024.png`,
    width: 1024,
    height: 1024,
  },
};

export const authorSchema = {
  "@type": "Person",
  name: "Akshat Thakur",
  url: "https://akshatt.in",
  sameAs: ["https://github.com/Akshatthakur22", "https://www.linkedin.com/in/akshatthakur22/"],
};

const SUFFIX = ` | ${SITE_NAME}`;

/**
 * Title for the layout's "%s | MacVoice" template. Titles that would pass
 * ~60 characters with the suffix are sent as-is, so Google doesn't cut them.
 */
export function fitTitle(title: string): Metadata["title"] {
  return title.length + SUFFIX.length <= 60 ? title : { absolute: title };
}

interface PageMetaInput {
  /** <title> text, without the "| MacVoice" suffix. */
  title: string;
  description: string;
  /** Path starting with "/", e.g. "/pricing". */
  path: string;
  /** Social title, if it should differ from the <title>. */
  socialTitle?: string;
  socialDescription?: string;
  type?: "website" | "article";
  image?: { url: string; width: number; height: number; alt: string };
}

/**
 * Complete metadata for one page. Next.js replaces (not merges) `openGraph`
 * and inherits `twitter` from the root layout, so every page must set both,
 * or it ends up with no og:image and the homepage's Twitter title.
 */
export function pageMetadata({
  title,
  description,
  path,
  socialTitle,
  socialDescription,
  type = "website",
  image = DEFAULT_OG_IMAGE,
}: PageMetaInput): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const ogTitle = socialTitle ?? title;
  const ogDescription = socialDescription ?? description;
  return {
    title: fitTitle(title),
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: "en_US",
      url,
      title: ogTitle,
      description: ogDescription,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@akshatthakur22",
      title: ogTitle,
      description: ogDescription,
      images: [image.url],
    },
  };
}
