import fs from "node:fs";
import path from "node:path";
import { Marked, type Tokens } from "marked";
import { categories, type BlogCategory } from "@/content/blog/categories";

/**
 * Blog posts live as Markdown files in src/content/blog/posts/<slug>.md.
 *
 * Front matter is one `key: <JSON value>` per line, between `---` lines:
 *
 *   ---
 *   title: "How to use dictation on Mac"
 *   description: "…"            (≈150 chars, used for search snippets)
 *   published: "2026-11-18"
 *   updated: "2026-12-01"       (optional)
 *   category: "mac-dictation"   (a slug from categories.ts)
 *   primaryKeyword: "…"
 *   tldr: "…"                   (2–3 sentence direct answer shown first)
 *   faq: [{"q": "…", "a": "…"}] (optional, rendered + FAQPage schema)
 *   seoTitle: "…"               (optional, the <title> tag if it should differ
 *                                from the H1; keep it under ~60 characters)
 *   related: ["slug", …]        (optional, hand-picked related guides)
 *   callout: "apple-dictation"  (optional, a key from callouts.ts; shown where
 *                                the body has <!-- macvoice -->, else after it)
 *   draft: true                 (optional, hides the post everywhere)
 *   lang: "de"                  (optional, BCP 47 language of the post; default
 *                                "en". Sets the article's lang, inLanguage and
 *                                the post page's own labels)
 *   ---
 */

export interface FaqEntry {
  q: string;
  a: string;
}

export interface PostMeta {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  published: string;
  updated?: string;
  category: string;
  primaryKeyword: string;
  tldr: string;
  faq: FaqEntry[];
  related: string[];
  callout?: string;
  draft: boolean;
  /** BCP 47 language code of the post body, e.g. "en" or "de". */
  lang: string;
  readingMinutes: number;
  wordCount: number;
  /** Slugs of other posts this post links to. */
  links: string[];
}

export interface Post extends PostMeta {
  html: string;
  toc: { id: string; text: string }[];
}

const POSTS_DIR = path.join(process.cwd(), "src", "content", "blog", "posts");

function parseFrontMatter(raw: string, file: string) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error(`Missing front matter in ${file}`);
  const data: Record<string, unknown> = {};
  for (const line of match[1].split("\n")) {
    if (!line.trim()) continue;
    const idx = line.indexOf(":");
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    try {
      data[key] = JSON.parse(value);
    } catch {
      throw new Error(`Bad front matter value for "${key}" in ${file}: ${value}`);
    }
  }
  return { data, body: match[2] };
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function render(body: string) {
  const toc: { id: string; text: string }[] = [];
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const text = this.parser.parseInline(tokens);
        const id = slugify(text);
        if (depth === 2) toc.push({ id, text: text.replace(/<[^>]+>/g, "") });
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },
      link({ href, title, tokens }: Tokens.Link) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href);
        const t = title ? ` title="${title}"` : "";
        return external
          ? `<a href="${href}"${t} target="_blank" rel="noopener">${text}</a>`
          : `<a href="${href}"${t}>${text}</a>`;
      },
      image({ href, title, text }: Tokens.Image) {
        const caption = title ? `<figcaption>${title}</figcaption>` : "";
        return `<figure><img src="${href}" alt="${text}" loading="lazy" decoding="async" />${caption}</figure>`;
      },
      table(token: Tokens.Table) {
        const head = token.header.map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`).join("");
        const rows = token.rows
          .map((r) => `<tr>${r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`)
          .join("");
        return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
      },
    },
  });
  const html = marked.parse(body, { async: false }) as string;
  return { html, toc };
}

function load(file: string): Post {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, body } = parseFrontMatter(raw, file);
  const slug = file.replace(/\.md$/, "");
  for (const key of ["title", "description", "published", "category", "tldr"]) {
    if (!data[key]) throw new Error(`Post ${slug} is missing "${key}"`);
  }
  if (!categories.some((c) => c.slug === data.category)) {
    throw new Error(`Post ${slug} has unknown category "${String(data.category)}"`);
  }
  const words = body.split(/\s+/).filter(Boolean).length;
  const links = [...new Set([...body.matchAll(/\]\(\/blog\/([a-z0-9-]+)/g)].map((m) => m[1]))].filter(
    (s) => s !== slug
  );
  const { html, toc } = render(body);
  return {
    slug,
    title: data.title as string,
    seoTitle: data.seoTitle as string | undefined,
    description: data.description as string,
    published: data.published as string,
    updated: data.updated as string | undefined,
    category: data.category as string,
    primaryKeyword: (data.primaryKeyword as string) ?? "",
    tldr: data.tldr as string,
    faq: (data.faq as FaqEntry[]) ?? [],
    related: (data.related as string[]) ?? [],
    callout: data.callout as string | undefined,
    links,
    draft: Boolean(data.draft),
    lang: (data.lang as string | undefined) ?? "en",
    readingMinutes: Math.max(2, Math.round(words / 220)),
    wordCount: words,
    html,
    toc,
  };
}

let cache: Post[] | null = null;

/** All published posts, newest first (ties broken by title). */
export function getAllPosts(): Post[] {
  if (!cache) {
    cache = fs
      .readdirSync(POSTS_DIR)
      .filter((f) => f.endsWith(".md"))
      .map(load)
      .filter((p) => !p.draft)
      .sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title));
  }
  return cache;
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string): Post[] {
  return getAllPosts().filter((p) => p.category === category);
}

/**
 * Related guides, best first: hand-picked `related` slugs, then posts this one
 * links to, posts that link back to it, and same-category posts. Ties keep the
 * newest-first order. Never includes the post itself.
 */
export function getRelatedPosts(post: Post, count = 4): Post[] {
  const all = getAllPosts().filter((p) => p.slug !== post.slug);
  const picked = post.related
    .map((slug) => all.find((p) => p.slug === slug))
    .filter((p): p is Post => Boolean(p));
  const score = (p: Post) =>
    (post.links.includes(p.slug) ? 3 : 0) + (p.links.includes(post.slug) ? 2 : 0) + (p.category === post.category ? 1 : 0);
  const rest = all
    .filter((p) => !picked.includes(p))
    .map((p, i) => ({ p, i, s: score(p) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((x) => x.p);
  return [...picked, ...rest].slice(0, count);
}

/** UI labels on a post page, in the post's own language. */
const POST_LABELS = {
  en: {
    blog: "Blog",
    by: "By",
    maker: "maker of MacVoice",
    updated: "Updated",
    minRead: "min read",
    shortAnswer: "Short answer",
    coverAlt: "cover image",
    contents: "In this guide",
    faq: "Frequently asked questions",
    related: "Related guides & comparisons",
    readGuide: "Read guide",
    asideTitle: "Voice typing that stays on your Mac",
    asideBody:
      "MacVoice types what you say at your cursor in any Mac app. It removes the “ums”, follows commands like “new line” and “scratch that”, never touches your clipboard, and never uploads your voice. Free, with no account.",
    install: "Install MacVoice free",
    ogLocale: "en_US",
  },
  de: {
    blog: "Blog",
    by: "Von",
    maker: "Entwickler von MacVoice",
    updated: "Aktualisiert am",
    minRead: "Min. Lesezeit",
    shortAnswer: "Kurze Antwort",
    coverAlt: "Titelbild",
    contents: "In dieser Anleitung",
    faq: "Häufige Fragen",
    related: "Weitere Anleitungen (auf Englisch)",
    readGuide: "Anleitung lesen",
    asideTitle: "Diktieren, das auf deinem Mac bleibt",
    asideBody:
      "MacVoice tippt, was du sagst, direkt an der Cursorposition – in jeder Mac-App. Es nutzt Apples Spracherkennung auf dem Gerät, lädt deine Stimme nie hoch und rührt deine Zwischenablage nicht an. Kostenlos, ohne Konto.",
    install: "MacVoice kostenlos installieren",
    ogLocale: "de_DE",
  },
} as const;

export type PostLabels = (typeof POST_LABELS)[keyof typeof POST_LABELS];

export function postLabels(lang: string): PostLabels {
  return lang in POST_LABELS ? POST_LABELS[lang as keyof typeof POST_LABELS] : POST_LABELS.en;
}

export function getCategoryFor(post: PostMeta): BlogCategory {
  return categories.find((c) => c.slug === post.category)!;
}

export function formatDate(iso: string, lang = "en") {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(lang === "en" ? "en-US" : lang, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
