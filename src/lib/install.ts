/**
 * MacVoice installs through Homebrew only. Single source of truth for the
 * commands shown across the site, docs, FAQ and llms.txt.
 */
export const BREW_INSTALL = "brew install --cask akshatthakur22/tap/mac-voice";
export const BREW_UPGRADE = "brew upgrade --cask mac-voice";
export const BREW_UNINSTALL = "brew uninstall --cask mac-voice";

/** Homebrew's own installer, exactly as published on https://brew.sh. */
export const HOMEBREW_SETUP =
  '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"';
