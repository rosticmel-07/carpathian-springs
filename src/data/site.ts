// Налаштування клієнта. Тексти — src/data/content.ts, житло — houses.ts, послуги — services.ts, ціни — prices.ts.

export const SITE = {
  sample: false,
  locales: ["uk"] as const satisfies readonly ("uk" | "en")[],
  key: "karpdgerela-pro",
  themeColor: "#141b22",
  accent: '#e8a07c',
  // Точних координат на сайті немає — мапа шукає за адресою.
  coords: encodeURIComponent("Карпатські джерела, вул. Івана Франка 60/2, Яремче"),
  socials: {
    instagram: "https://www.instagram.com/karpatski_dgerela" as string | null,
    facebook: "https://www.facebook.com/people/%D0%9A%D0%B0%D1%80%D0%BF%D0%B0%D1%82%D1%81%D1%8C%D0%BA%D1%96-%D0%94%D0%B6%D0%B5%D1%80%D0%B5%D0%BB%D0%B0/100043837634703" as string | null,
  },
};
