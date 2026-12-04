"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { BREW_INSTALL } from "@/lib/install";
import { cn } from "@/lib/utils";

function useCopy(text: string) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this command:", text);
    }
  }
  return { copied, copy };
}

function CopyButton({ text, dark, className }: { text: string; dark?: boolean; className?: string }) {
  const { copied, copy } = useCopy(text);
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : "Copy command"}
      className={cn(
        "flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 text-caption font-medium transition-colors duration-100",
        dark
          ? "bg-white/10 text-white/80 ring-1 ring-white/15 hover:bg-white/15 hover:text-white"
          : "border border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink",
        className
      )}
    >
      {copied ? (
        <>
          <Check className={cn("h-3.5 w-3.5", dark ? "text-success" : "text-success-ink")} aria-hidden="true" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          Copy
        </>
      )}
    </button>
  );
}

/** One copyable shell command on a light pill. */
export function CommandPill({ command, className }: { command: string; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 rounded-tile border border-line bg-sunken py-2 pl-4 pr-2",
        className
      )}
    >
      <code className="min-w-0 truncate text-left font-mono text-[13px] text-ink sm:text-[14px]">
        <span className="select-none text-ink-3">$ </span>
        {command}
      </code>
      <CopyButton text={command} />
    </div>
  );
}

const OUTPUT = [
  { text: "==> Tapping akshatthakur22/tap", tone: "info" },
  { text: "==> Downloading MacVoice (under 1 MB)", tone: "info" },
  { text: "==> Installing Cask mac-voice", tone: "info" },
  { text: "==> Moving App 'MacVoice.app' to '/Applications/MacVoice.app'", tone: "info" },
  { text: "🍺  mac-voice was successfully installed!", tone: "done" },
] as const;

/**
 * The Homebrew install command.
 * - "pill": compact and light, for heroes and CTAs.
 * - "terminal": a macOS Terminal window with what Homebrew prints, so people
 *   see the whole install is one line.
 */
export function BrewInstall({
  variant = "pill",
  className,
}: {
  variant?: "pill" | "terminal";
  className?: string;
}) {
  if (variant === "pill") return <CommandPill command={BREW_INSTALL} className={className} />;

  return (
    <figure
      className={cn(
        "overflow-hidden rounded-card bg-[oklch(0.2_0.01_286)] text-left shadow-e3 ring-1 ring-black/10",
        className
      )}
    >
      {/* Title bar */}
      <div className="flex h-10 items-center gap-2 border-b border-white/10 bg-white/[0.04] px-4">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" aria-hidden="true" />
        <figcaption className="flex-1 pr-12 text-center font-mono text-[12px] text-white/45">Terminal — zsh</figcaption>
      </div>

      <div className="p-4 font-mono text-[13px] leading-relaxed sm:p-5 sm:text-[14px]">
        <div className="flex items-start justify-between gap-3">
          <code className="min-w-0 break-words text-white">
            <span className="select-none text-[oklch(0.78_0.14_150)]">~ % </span>
            {BREW_INSTALL}
          </code>
          <CopyButton text={BREW_INSTALL} dark className="-mt-1" />
        </div>

        <p className="sr-only">Homebrew downloads MacVoice and moves it into your Applications folder.</p>
        <div aria-hidden="true" className="mt-3 space-y-0.5">
          {OUTPUT.map((line, i) => (
            <div
              key={line.text}
              className={cn(
                "term-line truncate",
                line.tone === "done" ? "pt-1 font-semibold text-[oklch(0.82_0.14_150)]" : "text-white/55"
              )}
              style={{ animationDelay: `${300 + i * 260}ms` }}
            >
              {line.text}
            </div>
          ))}
          <div className="term-line pt-1 text-white" style={{ animationDelay: `${300 + OUTPUT.length * 260}ms` }}>
            <span className="text-[oklch(0.78_0.14_150)]">~ % </span>
            <span className="term-caret" />
          </div>
        </div>
      </div>
    </figure>
  );
}
