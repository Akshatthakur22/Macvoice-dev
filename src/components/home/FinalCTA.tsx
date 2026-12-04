import React from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TrustLine } from "@/components/ui/TrustLine";
import { Reveal } from "@/components/ui/Reveal";
import { BrewInstall } from "@/components/support/BrewInstall";

export function FinalCTA() {
  return (
    <section className="py-12 lg:py-20">
      <Container>
        <Reveal className="flex flex-col items-center text-center">
          <AppIcon className="h-20 w-20 rounded-[22px] shadow-e3" label="MacVoice app icon" />
          <h2 className="text-h2 mt-8 max-w-[14ch] text-balance">
            <span className="text-ink">Your next email</span>{" "}
            <span className="text-ink-3">is one shortcut away.</span>
          </h2>
          <div className="mt-9 flex flex-col items-center">
            <Button href="/download" size="lg" arrow>
              Install MacVoice free
            </Button>
          </div>
          <BrewInstall className="mt-5 w-full max-w-[580px]" />
          <TrustLine className="mt-4 justify-center" />
        </Reveal>
      </Container>
    </section>
  );
}
