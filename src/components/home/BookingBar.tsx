"use client";

import { setQuery, useStayQuery } from "@/lib/query";
import { nightsBetween } from "@/lib/dates";
import DatesField from "../DatesField";
import Guests from "../Guests";
import { IArrow } from "../Icons";

/** Панель бронювання першого екрана: дати + гості → картки житла з ціною на ці ночі. */
export default function BookingBar() {
  const q = useStayQuery();
  const n = q.from && q.to ? nightsBetween(q.from, q.to) : 0;

  const go = () => {
    const el = document.getElementById("stay");
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -10 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <form
      className="bb"
      id="book"
      onSubmit={(e) => {
        e.preventDefault();
        go();
      }}
      aria-label="Пошук вільного житла"
    >
      <DatesField value={{ from: q.from, to: q.to }} onChange={(v) => setQuery({ from: v.from, to: v.to })} />
      <Guests value={q.g} onChange={(g) => setQuery({ g })} max={6} />
      <button type="submit" className="btn btn-glow bb__go">
        {n ? `Показати на ${n} ${n === 1 ? "ніч" : n < 5 ? "ночі" : "ночей"}` : "Показати вільне житло"}
        <IArrow />
      </button>
    </form>
  );
}
