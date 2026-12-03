"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DISTANCES } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

// Шкала — квадратний корінь від кілометрів: близькі точки не злипаються, 60 км вміщаються.
const MAXK = Math.sqrt(60);
const x = (km: number) => (Math.sqrt(km) / MAXK) * 100;

export default function Near() {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const d = DISTANCES[i];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".nr__pin", { opacity: 0, y: 10, duration: 0.5, stagger: 0.06, ease: "power2.out", scrollTrigger: { trigger: ".nr__ruler", start: "top 80%" } });
      gsap.from(".nr__line", { scaleX: 0, transformOrigin: "left", duration: 1.2, ease: "power3.inOut", scrollTrigger: { trigger: ".nr__ruler", start: "top 80%" } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="sec nr" id="near" ref={root} aria-labelledby="near-title">
      <div className="wrap">
        <div className="nr__head">
          <div>
            <p className="kicker">Що поруч</p>
            <h2 className="h2" id="near-title">
              Маковиця — одразу біля готелю, Буковель — за 32 км
            </h2>
          </div>
          <div className="nr__card" aria-live="polite">
            <p className="nr__km display num">{d.km ? `${String(d.km).replace(".", ",")} км` : "поруч"}</p>
            <p className="nr__name">{d.name}</p>
            <p className="nr__note">{d.note}</p>
          </div>
        </div>

        <div className="nr__ruler">
          <span className="nr__line" aria-hidden="true" />
          <span className="nr__home" aria-hidden="true">
            готель
          </span>
          <ul>
            {DISTANCES.map((p, k) => (
              <li key={p.name} style={{ left: `${x(p.km || k * 0.15)}%` }} className="nr__pin" data-up={k % 2 || undefined}>
                <button type="button" aria-pressed={k === i} onClick={() => setI(k)} onMouseEnter={() => setI(k)} onFocus={() => setI(k)}>
                  <i aria-hidden="true" />
                  <span>{p.name.replace(/, 984 м$/, "").replace(" Івано-Франківськ", "")}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <ol className="nr__list">
          {DISTANCES.map((p, k) => (
            <li key={p.name}>
              <button type="button" aria-pressed={k === i} onClick={() => setI(k)}>
                <span className="num">{p.km ? `${String(p.km).replace(".", ",")} км` : "поруч"}</span>
                {p.name}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
