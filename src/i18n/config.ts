import { SITE } from "@/data/site";

export const allLocales = ["uk", "en"] as const;
export type Locale = (typeof allLocales)[number];
/** Мови, увімкнені для цього клієнта (src/data/site.ts). */
export const locales: readonly Locale[] = SITE.locales;
export const defaultLocale: Locale = "uk";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
