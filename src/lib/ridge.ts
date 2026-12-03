// Профіль хребта (умовний силует Маковиці з вершиною праворуч від центру).
// x — 0..100 по ширині, y — 0..100 зверху вниз у межах смуги хребта.
export const RIDGE: [number, number][] = [
  [0, 72], [5, 63], [10, 67], [16, 53], [21, 57], [27, 45], [32, 49], [38, 35], [44, 40],
  [50, 26], [55, 30], [61, 8], [66, 19], [71, 16], [76, 31], [82, 27], [88, 42], [94, 37], [100, 48],
];

/** SVG path у viewBox 0 0 1000 200. */
export const ridgePath = (pts = RIDGE) =>
  pts.map(([x, y], i) => `${i ? "L" : "M"}${(x * 10).toFixed(1)} ${(y * 2).toFixed(1)}`).join(" ");

/** clip-path: polygon(), де хребет займає верхні `band`% елемента. */
export const ridgeClip = (band = 18) =>
  `polygon(${RIDGE.map(([x, y]) => `${x}% ${((y * band) / 100).toFixed(2)}%`).join(", ")}, 100% 100%, 0% 100%)`;

/** Горизонталі: кілька зміщених копій хребта для фактури. */
export const contours = (n = 7, step = 9) =>
  Array.from({ length: n }, (_, k) =>
    ridgePath(RIDGE.map(([x, y]) => [x, 40 + (y - 40) * Math.max(0.15, 1 - k * 0.11) + k * step] as [number, number])),
  );
