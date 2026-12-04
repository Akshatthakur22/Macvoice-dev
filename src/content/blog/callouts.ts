/**
 * In-article MacVoice callouts. A post opts in with `callout: "<key>"` in its
 * front matter and places it with a `<!-- macvoice -->` line in the body.
 *
 * Every claim must match what the app does (see src/lib/faq.ts). No numbers
 * that haven't been measured, no features that don't exist.
 */
export interface BlogCallout {
  title: string;
  body: string;
  /** Short "vs built-in" contrast, shown as two columns. */
  builtIn?: string[];
  macvoice?: string[];
}

export const callouts: Record<string, BlogCallout> = {
  "apple-dictation": {
    title: "Built-in Dictation, minus the cleanup work",
    body: "MacVoice uses the same on-device Apple speech engine as macOS, then tidies the text before it reaches your cursor, in any app.",
    builtIn: ["Types “um” and “uh”", "Custom words only via Voice Control", "“New line” can send a chat message"],
    macvoice: ["Removes fillers and stutters", "Learns your names and jargon", "Chat-safe line breaks, Terminal-safe commands"],
  },
  privacy: {
    title: "Dictation that never leaves your Mac",
    body: "MacVoice turns speech into text on your Mac with Apple’s on-device engine. No account, no analytics, no history, and your clipboard is never touched. Audio lives only in memory while you talk.",
  },
  chat: {
    title: "Say “new line” without sending the message",
    body: "MacVoice recognises Slack, WhatsApp, Teams, Discord, Telegram, Messages and Signal (and Slack and WhatsApp in the browser) and sends Shift+Return for “new line”, so you send only when you press Return.",
  },
  compare: {
    title: "Want the simplest private option?",
    body: "MacVoice is free, under 1 MB, and needs no model downloads: it uses Apple’s on-device engine, types while you talk, removes fillers, and follows “new line” and “scratch that”. It needs macOS 26.",
  },
  accuracy: {
    title: "Fix names once, not every time",
    body: "In MacVoice, add names and jargon under Settings → Words and the recogniser prefers your spellings. Replacements like “my email => name@example.com” handle the rest.",
  },
};
