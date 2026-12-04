import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TrustLine } from "@/components/ui/TrustLine";
import { Reveal } from "@/components/ui/Reveal";
import { BrewInstall } from "@/components/support/BrewInstall";
import { SupportPicker } from "@/components/support/SupportPicker";

/**
 * Free, installed with one Homebrew command; optionally fuelled by a coffee
 * (a one-time contribution through Polar).
 */
export function PricingSection({ withHeader = true }: { withHeader?: boolean }) {
  return (
    <section id="pricing" className="py-12 lg:py-20">
      <Container>
        {withHeader ? (
          <Reveal>
            <SectionHeader eyebrow="Pricing" title="Free for everyone." muted="Fuelled by coffee." />
          </Reveal>
        ) : null}

        <Reveal className="mx-auto grid max-w-[1080px] items-start gap-4 lg:grid-cols-[1.15fr_1fr]">
          {/* Free: the whole install is one command */}
          <div className="rounded-panel border border-line bg-surface p-5 shadow-e2 sm:p-7">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-eyebrow text-ink-2">MacVoice</p>
                <p className="mt-2 text-[56px] font-semibold leading-none tracking-[-0.04em] text-ink">Free</p>
              </div>
              <p className="pb-1 text-right text-[15px] font-medium text-ink-2">
                Every feature.
                <br />
                No trial, no subscription.
              </p>
            </div>

            <p className="text-body mt-6 text-ink-2">
              Install with one Homebrew command. Paste it into Terminal, press Return, and MacVoice is in your
              Applications folder.
            </p>
            <BrewInstall variant="terminal" className="mt-4" />

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <TrustLine />
              <Link
                href="/download"
                className="group inline-flex items-center gap-1 text-[15px] font-medium text-accent hover:underline"
              >
                Step-by-step install
                <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-soft group-hover:translate-x-[2px]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <SupportPicker />

            {/* Why it's free, in the maker's words */}
            <figure className="rounded-card border border-line bg-surface p-5 shadow-e1 sm:p-6">
              <blockquote className="text-body text-ink-2">
                &ldquo;MacVoice runs on your Mac, so it costs me almost nothing when you use it. I&apos;d rather it
                reach everyone who types all day than sit behind a paywall. If it saves you time, a coffee keeps the
                updates coming.&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-caption text-ink-2">
                <a href="https://akshatt.in/" target="_blank" rel="noreferrer" className="font-medium text-ink hover:text-accent">
                  Akshat Thakur
                </a>
                , who makes MacVoice
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
