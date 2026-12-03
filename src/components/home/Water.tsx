"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WATER } from "@/data/content";
import { photo } from "@/data/images";
import { POOL, serviceBySlug } from "@/data/services";
import { uah } from "@/data/prices";
import { IArrow } from "../Icons";

gsap.registerPlugin(ScrollTrigger);

const MIN = 20;
const MAX = 50;
const pos = (t: number) => ((t - MIN) / (MAX - MIN)) * 100;

type Row = {
  id: string;
  name: string;
  range: [number, number];
  temp: string;
  price: string;
  note: string;
  href: string;
  cta: string;
  img: StaticImageData | null;
  open?: boolean;
};

const s = (slug: "chan" | "dzhakuzi" | "sauna") => serviceBySlug(slug)!;

const ROWS: Row[] = [
  { id: "pool", name: "Басейн", range: POOL.temp, temp: "+25…26°", price: "для гостей", note: POOL.text, href: "/uk#stay", cta: "Обрати номер", img: photo("basein-3") },
  { id: "dzhakuzi", name: "Джакузі", range: [38, 42], temp: s("dzhakuzi").tempLabel!, price: `${uah(3500)} / 2 год`, note: s("dzhakuzi").lead, href: "/uk/poslugy/dzhakuzi", cta: "Обрати годину", img: photo("dzhakuzi-2") },
  { id: "chan", name: "Чан на травах", range: [40, 45], temp: s("chan").tempLabel!, price: `${uah(3000)} / 2 год`, note: s("chan").lead, href: "/uk/poslugy/chan", cta: "Обрати годину", img: null },
  { id: "sauna", name: "Сауна на дровах", range: [46, 50], temp: "жар — на ваш смак", price: `${uah(2000)} / 2 год`, note: s("sauna").lead, href: "/uk/poslugy/sauna", cta: "Обрати годину", img: null, open: true },
];

export default function Water() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const row = ROWS[active];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".wt__bar i", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".wt__rows", start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="sec dark wt" id="water" ref={root} aria-labelledby="water-title">
      <div className="wrap wt__grid">
        <div>
          <p className="kicker">{WATER.kicker}</p>
          <h2 className="h2" id="water-title">
            {WATER.title}
          </h2>
          <p className="lead wt__lead">{WATER.lead}</p>

          <div className="wt__axis num" aria-hidden="true">
            {[20, 25, 30, 35, 40, 45, 50].map((t) => (
              <span key={t} style={{ left: `${pos(t)}%` }}>
                {t}°
              </span>
            ))}
          </div>
          <ul className="wt__rows">
            {ROWS.map((r, i) => (
              <li key={r.id}>
                <button
                  type="button"
                  className="wt__row"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="wt__name">{r.name}</span>
                  <span className="wt__temp num">{r.temp}</span>
                  <span className="wt__bar" aria-hidden="true">
                    <i data-open={r.open || undefined} style={{ left: `${pos(r.range[0])}%`, width: `max(14px, ${pos(r.range[1]) - pos(r.range[0])}%)` }} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="wt__panel" aria-live="polite">
          <div className="wt__media" key={row.id}>
            {row.img ? (
              <Image src={row.img} alt={row.name} fill sizes="(min-width: 900px) 40vw, 92vw" placeholder="blur" />
            ) : (
              <div className="wt__gauge">
                <span className="display num">{row.id === "sauna" ? "дрова" : row.temp}</span>
                <small>{row.id === "chan" ? "джерельна вода · трави · вогнище" : "5–8 людей · кімната відпочинку"}</small>
              </div>
            )}
          </div>
          <div className="wt__info">
            <p className="wt__price num">{row.price}</p>
            <p>{row.note}</p>
            <Link href={row.href} className="btn btn-glow">
              {row.cta} <IArrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
