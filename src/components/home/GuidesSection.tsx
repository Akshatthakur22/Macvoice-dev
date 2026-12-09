import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { categories } from "@/content/blog/categories";
import { getPostBySlug, type Post } from "@/lib/blog";

/**
 * Homepage links to the guides closest to page 1 in Google, so the
 * homepage's authority pushes them over. Picked from Search Console
 * (28 days to 7 Dec 2026): average position 12–22 with real impressions.
 * Pages stuck at 40+ (Dragon, iPhone, "what is speech to text") need
 * backlinks more than homepage links. Revisit monthly.
 */
const FEATURED = [
  "apple-speechanalyzer-explained", // pos 17.7, 69 impressions
  "dictate-in-notion-and-obsidian", // pos 12.8, 54 impressions
  "why-dictation-gets-names-wrong", // pos 13.9
  "on-device-vs-cloud-speech-recognition", // pos 15.7
  "speech-to-text-accuracy-tips", // pos 21
  "best-microphone-for-dictation", // most impressions (81), pos 38
];

export function GuidesSection() {
  const posts = FEATURED.map((s) => getPostBySlug(s)).filter((p): p is Post => Boolean(p));
  if (posts.length === 0) return null;

  return (
    <section id="guides" className="py-12 lg:py-20">
      <Container>
        <Reveal>
          <SectionHeader eyebrow="Guides & comparisons" title="Dictation on Mac," muted="explained plainly." />
        </Reveal>

        <Reveal as="ul" className="mx-auto grid max-w-[1080px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => {
            const c = categories.find((x) => x.slug === p.category);
            return (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group flex h-full flex-col rounded-card border border-line bg-surface p-5 shadow-e1 transition-colors duration-100 hover:border-line-strong"
                >
                  {c ? (
                    <span className="text-eyebrow" style={{ color: c.color }}>
                      {c.short}
                    </span>
                  ) : null}
                  <span className="mt-2 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-ink group-hover:text-accent">
                    {p.title}
                  </span>
                  <span className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-ink-2">{p.description}</span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[14px] font-medium text-accent">
                    Read the guide
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-soft group-hover:translate-x-[2px]" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </Reveal>

        <p className="mt-8 text-center">
          <Link href="/blog" className="text-[15px] font-medium text-accent hover:underline">
            All dictation guides
          </Link>
        </p>
      </Container>
    </section>
  );
}
