import type { Locale } from "./config";

// Лише українська. Основні тексти — у src/data/content.ts.
const uk = {
  meta: {
    title: "Карпатські джерела — міні-готель на схилі Маковиці, Яремче",
    description:
      "18 номерів, 2 котеджі і 3 геокуполи в Яремчі. Басейн з підігрівом, чан, джакузі, сауна. Вільні дати й ціна на ваші ночі — одразу на сайті.",
  },
  brand: "Карпатські джерела",
  months: ["Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень", "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень"],
  weekdays: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"],
  booking: {
    selectCheckIn: "Оберіть дату заїзду",
    selectCheckOut: "Тепер — дату виїзду",
    prev: "Попередній місяць",
    next: "Наступний місяць",
    clear: "Скинути",
    legend: { booked: "зайнято", selected: "ваші дати" },
  },
};

export type Dictionary = typeof uk;

export function getDictionary(_locale: Locale): Dictionary {
  return uk;
}
