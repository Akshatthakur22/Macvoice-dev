"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

const BREW_COMMAND = "brew install --cask akshatthakur22/tap/mac-voice";

/** Copyable Homebrew install command, shown as the DMG's companion install path. */
export function BrewInstall({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(BREW_COMMAND);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable: nothing to fall back to, so stay silent.
    }
  }

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 rounded-tile border border-line bg-sunken py-2.5 pl-4 pr-2.5",
        className
      )}
    >
      <code className="truncate font-mono text-[13px] text-ink sm:text-[14px]">{BREW_COMMAND}</code>
      <button
        type="button"
        onClick={handleCopy}
        className="flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-3 text-caption font-medium text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-success-ink" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            Copy
          </>
        )}
      </button>
    </div>
  );
}
