// npm run photos — перебудовує src/data/images.ts з усіх фото в src/assets/photos/.
// Ключ фото = назва файлу без розширення: smereka-1.jpg → photo("smereka-1").
import fs from "node:fs";
import path from "node:path";

const dir = path.resolve("src/assets/photos");
const files = fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f)).sort();
const ident = (f) => "p_" + f.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9]/g, "_");

const out = `// Згенеровано: npm run photos. Не редагуйте вручну — додайте файл у src/assets/photos/ і перезапустіть.
import type { StaticImageData } from "next/image";

${files.map((f) => `import ${ident(f)} from "@/assets/photos/${f}";`).join("\n")}

const images: Record<string, StaticImageData> = {
${files.map((f) => `  "${f.replace(/\.[^.]+$/, "")}": ${ident(f)},`).join("\n")}
};

export function photo(id: string): StaticImageData {
  const img = images[id];
  if (!img) throw new Error(\`Photo \${id} is not in src/assets/photos\`);
  return img;
}
`;
fs.writeFileSync("src/data/images.ts", out);
console.log(`✓ src/data/images.ts: ${files.length} фото`);
