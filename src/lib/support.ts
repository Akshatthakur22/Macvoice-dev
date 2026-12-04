/**
 * MacVoice is free. People who love it can "buy me a coffee": a one-time
 * contribution paid through Polar. Single source of truth for amounts and
 * perks, used by the site UI and validated again by /api/checkout.
 *
 * Keep the paid floor at $3 (one coffee): below that, payment fees take most of it.
 */
export const SUPPORT_MIN_USD = 3;
export const SUPPORT_MAX_USD = 500;

/** One coffee. Contributions are a whole number of coffees. */
export const COFFEE_USD = 3;
export const COFFEE_CHOICES = [1, 3, 5];
export const SUGGESTED_COFFEES = 3;
export const MAX_COFFEES = Math.floor(SUPPORT_MAX_USD / COFFEE_USD);

/** What supporters get. Every line here must stay true. */
export const SUPPORTER_PERKS = [
  "Any future MacVoice Pro features, free",
  "Early builds before public release",
  "A direct line to the developer",
];

export function isValidSupportAmount(usd: unknown): usd is number {
  return (
    typeof usd === "number" &&
    Number.isInteger(usd) &&
    usd >= SUPPORT_MIN_USD &&
    usd <= SUPPORT_MAX_USD
  );
}
