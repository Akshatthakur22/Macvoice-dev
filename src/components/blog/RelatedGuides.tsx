import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/content/blog/categories";
import type { PostMeta } from "@/lib/blog";

/**
 * "Related guides & comparisons" at the end of every post. Descriptive anchor
 * text (the target's own title) helps readers and search engines alike.
 */
export function RelatedGuides({
  posts,
  title = "Related guides & comparisons",
  cta = "Read guide",
}: {
  posts: PostMeta[];
  title?: string;
  cta?: string;
}) {
  if (posts.length === 0) return null;
  return (
    <nav aria-labelledby="related-guides" className="mt-14">
      <h2 id="related-guides" className="text-xl font-bold tracking-tight text-[#1D1D1F] mb-4">
        {title}
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {posts.map((p) => {
          const c = categories.find((x) => x.slug === p.category);
          return (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-[#E8E8ED] p-4 transition-colors hover:border-[#0071E3]/40"
              >
                {c ? (
                  <span className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: c.color }}>
                    {c.short}
                  </span>
                ) : null}
                <span className="font-semibold leading-snug text-[#1D1D1F] group-hover:text-[#0071E3]">{p.title}</span>
                <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6E6E73]">{p.description}</span>
                <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-medium text-[#0071E3]">
                  {cta} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
