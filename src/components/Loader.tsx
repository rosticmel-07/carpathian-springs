"use client";

import { useEffect, useState } from "react";
import { ridgePath } from "@/lib/ridge";

const KEY = "kd-pro-loader";
/** Рішення приймаємо один раз на завантаження сторінки (ефект у dev запускається двічі). */
let skipDecided: boolean | null = null;

/** «Захід за хребет»: лінія хребта малюється, сонце сідає за неї, ніч піднімається. Один раз за сесію. */
export default function Loader() {
  const [state, setState] = useState<"on" | "leave" | "off">("on");

  useEffect(() => {
    if (skipDecided === null) {
      skipDecided = Boolean(
        sessionStorage.getItem(KEY) ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
          new URLSearchParams(location.search).has("shot"),
      );
      sessionStorage.setItem(KEY, "1");
    }
    if (skipDecided) {
      queueMicrotask(() => setState("off"));
      return;
    }
    const a = setTimeout(() => setState("leave"), 1900);
    const b = setTimeout(() => setState("off"), 2900);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  if (state === "off") return null;
  const d = ridgePath();

  return (
    <div className="ld" data-state={state} aria-hidden="true">
      <div className="ld__sky">
        <svg className="ld__svg" viewBox="0 0 1000 200" preserveAspectRatio="none">
          <defs>
            <clipPath id="ld-above">
              <path d={`${d} L1000 0 L0 0 Z`} />
            </clipPath>
          </defs>
          <g clipPath="url(#ld-above)">
            <circle className="ld__sun" cx="610" cy="40" r="34" />
          </g>
          <path className="ld__line" d={d} pathLength={1} />
        </svg>
        <p className="ld__name">Карпатські джерела</p>
      </div>
    </div>
  );
}
