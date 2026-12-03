"use client";

import { useEffect, useState } from "react";
import { houseBySlug, type HouseSlug } from "@/data/houses";
import { totalFor, uah } from "@/data/prices";
import { nightsBetween } from "@/lib/dates";
import { useStayQuery } from "@/lib/query";

/** Липка панель на телефоні: сума і перехід до календаря. Ховається, коли календар на екрані. */
export default function MobileBar({ slug }: { slug: HouseSlug }) {
  const h = houseBySlug(slug)!;
  const q = useStayQuery();
  const [inView, setInView] = useState(false);
  const [top, setTop] = useState(true);
  const hide = inView || top;

  useEffect(() => {
    const el = document.getElementById("booking");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(el);
    const onScroll = () => setTop(window.scrollY < 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const has = q.from && q.to;
  const total = has ? totalFor(h.rates, q.from!, q.to!) : null;
  const n = has ? nightsBetween(q.from!, q.to!) : 0;

  return (
    <div className="mb" data-hide={hide || undefined}>
      <div>
        <b className="num">{total ? uah(total) : `від ${uah(Math.min(h.rates.autumn, h.rates.january))}`}</b>
        <span>{total ? `за ${n} ${n === 1 ? "ніч" : n < 5 ? "ночі" : "ночей"}` : "за ніч"}</span>
      </div>
      <a href="#booking" className="btn btn-glow">
        {has ? "Забронювати" : "Обрати дати"}
      </a>
    </div>
  );
}
