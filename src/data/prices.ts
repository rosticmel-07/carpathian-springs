// Ціни з karpdgerela.com.ua/home/tsiny (за добу, сніданок входить у вартість).
// Три сезони з їхньої таблиці + акція з головної: «до 25.12 на всі категорії номерів −20%».
// Після 31.01 цін на сайті немає — показуємо «суму назве адміністратор».
import { addDays, type ISODate } from "@/lib/dates";

export type Season = "autumn" | "newYear" | "january";

export const SEASONS: { key: Season; from: ISODate; to: ISODate; label: string }[] = [
  { key: "autumn", from: "2026-09-01", to: "2026-12-28", label: "до 28.12" },
  { key: "newYear", from: "2026-12-29", to: "2027-01-09", label: "Новорічний, 29.12–09.01" },
  { key: "january", from: "2027-01-10", to: "2027-01-31", label: "Січень, 10.01–31.01" },
];

/** Остання ніч, на яку діє акція −20% (ніч з 24 на 25 грудня). */
export const PROMO = { until: "2026-12-24", off: 0.2 };

export const seasonOf = (night: ISODate): Season | null =>
  SEASONS.find((s) => s.from <= night && night <= s.to)?.key ?? null;

export type Rates = Record<Season, number>;
export type Night = { date: ISODate; season: Season | null; price: number | null; promo: boolean };

export function nightsFor(rates: Rates, from: ISODate, to: ISODate): Night[] {
  const out: Night[] = [];
  for (let d = from; d < to; d = addDays(d, 1)) {
    const season = seasonOf(d);
    const promo = season === "autumn" && d <= PROMO.until;
    const base = season ? rates[season] : null;
    out.push({ date: d, season, price: base === null ? null : Math.round(base * (promo ? 1 - PROMO.off : 1)), promo });
  }
  return out;
}

/** Сума за проживання; null — якщо хоча б одна ніч поза сезонами з таблиці. */
export function totalFor(rates: Rates, from: ISODate, to: ISODate): number | null {
  const n = nightsFor(rates, from, to);
  return n.some((x) => x.price === null) ? null : n.reduce((s, x) => s + x.price!, 0);
}

/** Ціна найближчої ночі від сьогодні (з акцією, якщо діє). */
export function tonight(rates: Rates, date: ISODate) {
  return nightsFor(rates, date, addDays(date, 1))[0];
}

export const uah = (n: number) => new Intl.NumberFormat("uk-UA").format(n).replace(/,/g, " ") + " ₴";
