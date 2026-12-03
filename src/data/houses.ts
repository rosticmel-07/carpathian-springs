import type { StaticImageData } from "next/image";
import { photo as u } from "./images";
import type { Rates } from "./prices";

export type HouseSlug = "kotedzh" | "shale" | "heokupol" | "lyuks-4" | "deluks-3" | "lyuks-hory" | "standart";
export type Who = "couple" | "kids" | "company" | "house";

export type House = {
  slug: HouseSlug;
  /** Як підписано в таблиці цін на їхньому сайті / в таблиці адміністратора. */
  sheetName: string;
  kind: string;
  name: string;
  short: string;
  tagline: string;
  description: string[];
  guests: number;
  extra: number;
  bedrooms: number;
  area: number;
  /** Скільки таких на території (з опису на головній). */
  count: number;
  rates: Rates;
  who: Who[];
  cover: StaticImageData;
  gallery: StaticImageData[];
  amenities: string[];
  view: string;
};

const breakfast = "Сніданок у вартості";

export const houses: House[] = [
  {
    slug: "kotedzh",
    sheetName: "Котедж",
    kind: "Окремий будинок",
    name: "Котедж",
    short: "Котедж",
    tagline: "Окремий будинок на 59 м² для родини чи двох пар",
    description: [
      "На території два однакові котеджі. У кожному дві спальні на чотирьох гостей, ще двох можна поселити додатково.",
      "З балкона видно гори й Яремче, там стоять шезлонги. У котеджі міні-бар, фен і косметичний набір.",
    ],
    guests: 4,
    extra: 2,
    bedrooms: 2,
    area: 59,
    count: 2,
    rates: { autumn: 8000, newYear: 15000, january: 9500 },
    who: ["kids", "company", "house"],
    cover: u("kotedzh-1"),
    gallery: [u("kotedzh-2"), u("kotedzh-5"), u("kotedzh-6"), u("kotedzh-7"), u("kotedzh-8"), u("kotedzh-4")],
    amenities: ["2 спальні, 4 + 2 гостей", "Балкон з шезлонгами", "Міні-бар", "Фен і косметичний набір", breakfast, "Wi‑Fi"],
    view: "гори й Яремче",
  },
  {
    slug: "shale",
    sheetName: "Шале",
    kind: "Окремий вхід",
    name: "Шале з каміном",
    short: "Шале",
    tagline: "Камін у вітальні, окремий вхід і балкон над водоймою",
    description: [
      "Одна спальня з двоспальним ліжком і розкладний диван, тож поміститься до чотирьох гостей. Вхід окремий.",
      "З балкона видно гори й водойму, на ньому шезлонги. Камін у вітальні.",
    ],
    guests: 2,
    extra: 2,
    bedrooms: 1,
    area: 56,
    count: 1,
    rates: { autumn: 6000, newYear: 10800, january: 7100 },
    who: ["couple", "kids", "house"],
    cover: u("shale-2"),
    gallery: [u("shale-1"), u("shale-3"), u("shale-4"), u("shale-5"), u("shale-6")],
    amenities: ["Камін", "Окремий вхід", "Балкон з шезлонгами", "Розкладний диван на 2", breakfast, "Wi‑Fi"],
    view: "гори й водойма",
  },
  {
    slug: "heokupol",
    sheetName: "Куля",
    kind: "Глемпінг",
    name: "Геокупол",
    short: "Геокупол",
    tagline: "Green forest, Brown rock і Blue dream: купол з терасою над долиною",
    description: [
      "Три куполи діаметром 7 метрів і висотою 4 метри. Спальня на двох дорослих, на другому ярусі ще два місця для дітей.",
      "Перед кожним куполом простора тераса з видом на гори. Додаткове місце — 1000 грн зі сніданком.",
    ],
    guests: 2,
    extra: 2,
    bedrooms: 1,
    area: 38,
    count: 3,
    rates: { autumn: 6200, newYear: 10500, january: 6800 },
    who: ["couple", "kids"],
    cover: u("kupol-1"),
    gallery: [u("kupol-2"), u("kupol-plaid"), u("kupol-4"), u("kupol-5"), u("kupol-3"), u("kupol-6")],
    amenities: ["2 дорослих + діти", "Другий ярус з 2 місцями", "Тераса з видом на гори", "Три куполи на вибір", breakfast, "Wi‑Fi"],
    view: "долина і Яремче",
  },
  {
    slug: "lyuks-4",
    sheetName: "Люкс двокімнатний чотиримісний",
    kind: "Корпус 1",
    name: "Люкс чотиримісний",
    short: "Люкс на чотирьох",
    tagline: "Дві спальні, балкон і скляна лоджія",
    description: [
      "44 м², дві окремі спальні на чотирьох. Підходить родині з дітьми-підлітками або двом парам.",
      "Крім балкона, є окрема скляна лоджія з шезлонгами. Звідти видно гори і Яремче.",
    ],
    guests: 4,
    extra: 0,
    bedrooms: 2,
    area: 44,
    count: 1,
    rates: { autumn: 5600, newYear: 10200, january: 6500 },
    who: ["kids", "company"],
    cover: u("lyuks-4-1"),
    gallery: [u("lyuks-4-2"), u("lyuks-4-3"), u("lyuks-4-4"), u("lyuks-4-5"), u("lyuks-4-6")],
    amenities: ["2 спальні", "Скляна лоджія", "Балкон", breakfast, "Wi‑Fi"],
    view: "гори й Яремче",
  },
  {
    slug: "deluks-3",
    sheetName: "Тримісний",
    kind: "Корпус 1",
    name: "Тримісний делюкс",
    short: "Делюкс на трьох",
    tagline: "Окремий вхід просто на терасу з видом на водойму",
    description: [
      "33 м² у корпусі 1, одна спальня на трьох. Вхід окремий, одразу на терасу.",
      "На терасі шезлонги, видно гори й водойму.",
    ],
    guests: 3,
    extra: 0,
    bedrooms: 1,
    area: 33,
    count: 1,
    rates: { autumn: 4400, newYear: 6500, january: 5000 },
    who: ["kids", "couple"],
    cover: u("deluks-3-2"),
    gallery: [u("deluks-3-1"), u("deluks-3-3"), u("deluks-3-4"), u("deluks-3-5"), u("deluks-3-6"), u("deluks-3-7")],
    amenities: ["До 3 гостей", "Окремий вхід", "Тераса з шезлонгами", breakfast, "Wi‑Fi"],
    view: "гори й водойма",
  },
  {
    slug: "lyuks-hory",
    sheetName: "Люкс 2 корпус",
    kind: "Корпус 2",
    name: "Люкс з видом на гори",
    short: "Люкс з видом",
    tagline: "Двомісний номер під дахом, балкон на хребет",
    description: ["24 м², одна спальня на двох, вихід на балкон з видом на гори."],
    guests: 2,
    extra: 0,
    bedrooms: 1,
    area: 24,
    count: 1,
    rates: { autumn: 4600, newYear: 6500, january: 4600 },
    who: ["couple"],
    cover: u("lyuks-hory-2"),
    gallery: [u("lyuks-hory-1"), u("lyuks-hory-3"), u("lyuks-hory-4"), u("lyuks-hory-5"), u("lyuks-hory-6")],
    amenities: ["Для двох", "Балкон з видом на гори", breakfast, "Wi‑Fi"],
    view: "хребет",
  },
  {
    slug: "standart",
    sheetName: "Стандарт",
    kind: "Корпус 1",
    name: "Стандарт",
    short: "Стандарт",
    tagline: "Двомісний номер зі скляною лоджією на гори",
    description: [
      "22 м², одна спальня на двох. Скляна лоджія спільна для двох сусідніх номерів, з неї видно гори.",
    ],
    guests: 2,
    extra: 0,
    bedrooms: 1,
    area: 22,
    count: 1,
    rates: { autumn: 3200, newYear: 5200, january: 4200 },
    who: ["couple"],
    cover: u("standart-1"),
    gallery: [u("standart-2"), u("standart-3"), u("standart-4"), u("standart-5"), u("standart-6")],
    amenities: ["Для двох", "Скляна лоджія на 2 номери", breakfast, "Wi‑Fi"],
    view: "гори",
  },
];

export const houseBySlug = (slug: string) => houses.find((h) => h.slug === slug);

export const WHO: { key: Who | "all"; label: string }[] = [
  { key: "all", label: "Усе житло" },
  { key: "couple", label: "Удвох" },
  { key: "kids", label: "З дітьми" },
  { key: "company", label: "Компанією" },
  { key: "house", label: "Окремий вхід" },
];
