"use client";

import React, { useState } from "react";
import { AlertCircle, ArrowRight, Check, Coffee, Minus, Plus } from "lucide-react";
import {
  COFFEE_CHOICES,
  COFFEE_USD,
  MAX_COFFEES,
  SUGGESTED_COFFEES,
  SUPPORTER_PERKS,
  isValidSupportAmount,
} from "@/lib/support";
import { cn } from "@/lib/utils";

/** Opens Polar checkout for a one-time contribution of `usd` dollars. */
function useContribution() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const start = async (usd: number) => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: usd }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Couldn't start checkout.");
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't start checkout. Please try again.");
      setLoading(false);
    }
  };

  return { start, loading, error };
}

const plural = (n: number) => (n === 1 ? "coffee" : "coffees");

/** A row of cups, one per coffee (capped, with a "+n" after). */
function Cups({ count }: { count: number }) {
  const shown = Math.min(count, 8);
  return (
    <div aria-hidden="true" className="flex h-7 items-center gap-1">
      {Array.from({ length: shown }, (_, i) => (
        <Coffee key={i} className="h-6 w-6 text-[oklch(0.45_0.08_55)]" strokeWidth={2} />
      ))}
      {count > shown ? <span className="ml-1 text-[14px] font-semibold text-[oklch(0.45_0.08_55)]">+{count - shown}</span> : null}
    </div>
  );
}

/**
 * "Buy me a coffee": an optional one-time contribution through Polar.
 * Never blocks the install; the app is free either way.
 */
export function SupportPicker({ className }: { className?: string }) {
  const [coffees, setCoffees] = useState(SUGGESTED_COFFEES);
  const { start, loading, error } = useContribution();

  const amount = coffees * COFFEE_USD;
  const valid = isValidSupportAmount(amount);
  const step = (d: number) => setCoffees((c) => Math.min(MAX_COFFEES, Math.max(1, c + d)));

  return (
    <div
      className={cn(
        "rounded-card bg-[oklch(0.975_0.025_85)] p-5 ring-1 ring-[oklch(0.9_0.05_85)] sm:p-6",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFDD00] shadow-e1">
          <Coffee className="h-5 w-5 text-ink" strokeWidth={2.25} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-ink">Buy me a coffee</h3>
          <p className="text-caption text-ink-2">${COFFEE_USD} a coffee · one-time · optional</p>
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="sr-only">How many coffees?</legend>
        <div className="flex flex-wrap items-center gap-2">
          {COFFEE_CHOICES.map((n) => (
            <label
              key={n}
              className={cn(
                "flex h-11 min-w-[64px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-[15px] font-semibold ring-1 transition-colors duration-100 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent",
                coffees === n
                  ? "bg-ink text-white ring-ink"
                  : "bg-surface text-ink ring-line hover:ring-line-strong"
              )}
            >
              <input
                type="radio"
                name="coffees"
                value={n}
                checked={coffees === n}
                onChange={() => setCoffees(n)}
                className="sr-only"
              />
              <Coffee className="h-4 w-4" aria-hidden="true" />
              {n}
            </label>
          ))}

          <div className="flex h-11 items-center rounded-full bg-surface ring-1 ring-line">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={coffees <= 1}
              aria-label="One fewer coffee"
              className="flex h-11 w-10 cursor-pointer items-center justify-center rounded-l-full text-ink-2 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <output aria-live="polite" className="min-w-[2ch] text-center text-[15px] font-semibold tabular-nums text-ink">
              {coffees}
            </output>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={coffees >= MAX_COFFEES}
              aria-label="One more coffee"
              className="flex h-11 w-10 cursor-pointer items-center justify-center rounded-r-full text-ink-2 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </fieldset>

      <div className="mt-4">
        <Cups count={coffees} />
      </div>

      <button
        type="button"
        disabled={!valid || loading}
        onClick={() => valid && start(amount)}
        className="group mt-4 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FFDD00] px-6 text-[15px] font-semibold text-ink shadow-[0_2px_0_0_oklch(0.7_0.13_85)] transition-[background-color,translate,box-shadow] duration-100 hover:bg-[#F7D400] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Opening checkout…" : `Buy ${coffees} ${plural(coffees)} · $${amount}`}
        {!loading ? (
          <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-soft group-hover:translate-x-[2px]" aria-hidden="true" />
        ) : null}
      </button>

      {error ? (
        <p role="alert" className="mt-3 flex items-center gap-2 text-caption text-red-600">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}

      <ul className="mt-5 space-y-1.5 text-[14px] text-ink-2">
        {SUPPORTER_PERKS.map((p) => (
          <li key={p} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-success-ink" aria-hidden="true" />
            {p}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-caption text-ink-2">
        Paid securely through Polar. 14-day refund, no questions asked.
      </p>
    </div>
  );
}
