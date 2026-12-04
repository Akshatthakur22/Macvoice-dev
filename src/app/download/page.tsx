import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { AppIcon } from "@/components/ui/AppIcon";
import { TrustLine } from "@/components/ui/TrustLine";
import { SetupSteps } from "@/components/support/SetupSteps";
import { SupportPicker } from "@/components/support/SupportPicker";
import { ShareMacVoice } from "@/components/support/ShareMacVoice";
import { BrewInstall, CommandPill } from "@/components/support/BrewInstall";
import { JsonLd, buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { BREW_INSTALL, BREW_UNINSTALL, BREW_UPGRADE, HOMEBREW_SETUP } from "@/lib/install";
import { SITE_URL, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Install MacVoice with Homebrew (One Command)",
  description:
    "Install MacVoice, free offline dictation for Mac, with one Homebrew command. Paste it into Terminal, allow two permissions, and start talking. macOS 26+.",
  path: "/download",
});

const schemas = [
  buildBreadcrumbSchema([
    { name: "Home", item: SITE_URL },
    { name: "Install", item: `${SITE_URL}/download` },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to install MacVoice on a Mac with Homebrew",
    totalTime: "PT1M",
    tool: [{ "@type": "HowToTool", name: "Homebrew" }],
    step: [
      { "@type": "HowToStep", name: "Open Terminal", text: "Press Command + Space, type Terminal and press Return." },
      { "@type": "HowToStep", name: "Run the install command", text: `Paste '${BREW_INSTALL}' and press Return.` },
      {
        "@type": "HowToStep",
        name: "Open MacVoice and allow permissions",
        text: "Open MacVoice from Applications and allow Microphone and Accessibility when macOS asks.",
      },
      { "@type": "HowToStep", name: "Start talking", text: "Click into any text box, press Option + Space and talk." },
    ],
  },
];

const code = "font-mono text-[0.9em] text-ink bg-sunken border border-line rounded-[6px] px-1.5 py-0.5";

export default function InstallPage() {
  return (
    <div className="py-12 lg:py-20">
      <JsonLd schema={schemas} />
      <Container className="max-w-[880px]">
        <div className="flex flex-col items-center text-center">
          <AppIcon className="h-16 w-16 rounded-[18px] shadow-e3" label="MacVoice app icon" />
          <h1 className="text-h2 mt-6 text-balance">
            <span className="text-ink">Install MacVoice</span>{" "}
            <span className="text-ink-3 sm:block">with one command.</span>
          </h1>
          <p className="text-body-lg mt-4 max-w-[560px] text-pretty text-ink-2">
            Open Terminal, paste this, press Return. Homebrew downloads MacVoice (under 1 MB) and puts it in your
            Applications folder. That&apos;s the whole install.
          </p>
        </div>

        <BrewInstall variant="terminal" className="mx-auto mt-10 max-w-[720px]" />
        <TrustLine className="mt-4 justify-center" />

        <section aria-labelledby="setup" className="mt-14">
          <h2 id="setup" className="text-eyebrow mb-4 text-ink-2">
            From zero to talking in about a minute
          </h2>
          <SetupSteps />
        </section>

        <section
          aria-labelledby="no-brew"
          className="mt-6 rounded-card border border-line bg-surface p-5 shadow-e1 sm:p-6"
        >
          <h2 id="no-brew" className="text-h3 text-ink">
            Don&apos;t have Homebrew yet?
          </h2>
          <p className="text-body mt-1 text-ink-2">
            Homebrew is the free, open-source package manager most Mac developers use. Install it once with the command
            from{" "}
            <a href="https://brew.sh" target="_blank" rel="noopener" className="font-medium text-accent underline-offset-4 hover:underline">
              brew.sh
            </a>
            , follow the &ldquo;Next steps&rdquo; it prints, then run the MacVoice command above.
          </p>
          <CommandPill command={HOMEBREW_SETUP} className="mt-4" />
          <p className="text-caption mt-3 text-ink-2">
            Not sure? Run <code className={code}>brew --version</code>. If it prints a version number, you already have
            it.
          </p>
        </section>

        <section aria-labelledby="manage" className="mt-6 grid gap-3">
          <h2 id="manage" className="sr-only">
            Update or remove MacVoice
          </h2>
          <div className="rounded-card border border-line bg-surface p-5 shadow-e1">
            <h3 className="text-[16px] font-semibold text-ink">Update to the latest version</h3>
            <CommandPill command={BREW_UPGRADE} className="mt-3" />
          </div>
          <div className="rounded-card border border-line bg-surface p-5 shadow-e1">
            <h3 className="text-[16px] font-semibold text-ink">Remove it completely</h3>
            <CommandPill command={BREW_UNINSTALL} className="mt-3" />
          </div>
        </section>

        <p className="text-body mt-6 text-ink-2">
          macOS says it &ldquo;can&apos;t be opened&rdquo; the first time? Open{" "}
          <em>System Settings → Privacy &amp; Security</em> and click <strong>Open Anyway</strong>. More help in the{" "}
          <Link href="/docs" className="font-medium text-accent underline-offset-4 hover:underline">
            MacVoice guide
          </Link>
          .
        </p>

        <section aria-labelledby="back-it" className="mt-14 grid items-start gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 id="back-it" className="text-h3 text-ink">
              If MacVoice earns a place on your Mac, buy me a coffee.
            </h2>
            <p className="text-body mt-2 text-ink-2">
              It&apos;s free, and it stays free. I&apos;m one developer, and coffees from people who love it fund every
              update. Totally optional.
            </p>
          </div>
          <SupportPicker />
        </section>

        <section aria-labelledby="share" className="mt-14">
          <h2 id="share" className="text-h3 text-ink">
            Know someone who types all day?
          </h2>
          <p className="text-body mt-1 text-ink-2">Sharing MacVoice helps more than you&apos;d think.</p>
          <div className="mt-4">
            <ShareMacVoice />
          </div>
        </section>

        <p className="text-body mt-12 text-ink-2">
          Something not working, or an idea?{" "}
          <a href="mailto:akshatthakur22@gmail.com" className="font-medium text-accent underline-offset-4 hover:underline">
            Email me
          </a>
          . I read every message.
        </p>
      </Container>
    </div>
  );
}
