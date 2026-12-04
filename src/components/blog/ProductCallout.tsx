import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { AppIcon } from "@/components/ui/AppIcon";
import type { BlogCallout } from "@/content/blog/callouts";

/** A quiet, in-article MacVoice note. Helpful first, one link out. */
export function ProductCallout({ callout }: { callout: BlogCallout }) {
  return (
    <aside
      aria-label="About MacVoice"
      className="my-10 rounded-2xl border border-[#E8E8ED] bg-[#F5F5F7] p-5 sm:p-6"
    >
      <div className="flex items-start gap-3">
        <AppIcon className="h-9 w-9 shrink-0 rounded-[10px]" />
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E6E73]">From the maker of MacVoice</p>
          <p className="mt-1 text-[17px] font-semibold leading-snug text-[#1D1D1F]">{callout.title}</p>
        </div>
      </div>
      <p className="mt-3 text-[15px] leading-relaxed text-[#3A3A3C]">{callout.body}</p>

      {callout.builtIn && callout.macvoice ? (
        <div className="mt-4 grid gap-3 text-[14px] sm:grid-cols-2">
          <div className="rounded-xl border border-[#E8E8ED] bg-white p-4">
            <p className="mb-2 text-xs font-semibold text-[#6E6E73]">macOS Dictation</p>
            <ul className="space-y-1.5 text-[#3A3A3C]">
              {callout.builtIn.map((t) => (
                <li key={t} className="flex gap-2">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#86868B]" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[#0071E3]/25 bg-white p-4">
            <p className="mb-2 text-xs font-semibold text-[#0071E3]">MacVoice</p>
            <ul className="space-y-1.5 text-[#1D1D1F]">
              {callout.macvoice.map((t) => (
                <li key={t} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <Link href="/download" className="group inline-flex items-center gap-1 font-medium text-[#0071E3] hover:underline">
          Install MacVoice free
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
        <span className="text-[#6E6E73]">One Homebrew command · macOS 26+ · no account</span>
      </div>
    </aside>
  );
}
