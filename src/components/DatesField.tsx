"use client";

import { useEffect, useRef, useState } from "react";
import RangeCalendar, { type DateValue } from "./RangeCalendar";
import { useMedia } from "./useMedia";
import { fromISO, type Range } from "@/lib/dates";
import { ICal, IClose } from "./Icons";

const fmt = new Intl.DateTimeFormat("uk-UA", { day: "numeric", month: "short" });
export const shortDate = (d?: string) => (d ? fmt.format(fromISO(d)).replace(".", "") : "—");

type Props = {
  value: DateValue;
  onChange: (v: DateValue) => void;
  booked?: Range[];
  tone?: "light" | "dark";
};

/** Поле «Заїзд — Виїзд» з календарем у випадному вікні (на телефоні — знизу на весь екран). */
export default function DatesField({ value, onChange, booked = [], tone = "light" }: Props) {
  const [open, setOpen] = useState(false);
  const wide = useMedia("(min-width: 900px)", true);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (wide && box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, wide]);

  const change = (v: DateValue) => {
    onChange(v);
    if (v.from && v.to) setTimeout(() => setOpen(false), 260);
  };

  return (
    <div className="df" ref={box} data-tone={tone}>
      <button type="button" className="df__btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="dialog">
        <span className="df__cell">
          <span className="df__k">Заїзд</span>
          <span className="df__v num">{shortDate(value.from)}</span>
        </span>
        <span className="df__sep" aria-hidden="true" />
        <span className="df__cell">
          <span className="df__k">Виїзд</span>
          <span className="df__v num">{shortDate(value.to)}</span>
        </span>
        <ICal className="df__ico" />
      </button>
      {open && (
        <div className="df__pop" role="dialog" aria-label="Оберіть дати">
          <div className="df__pophead">
            <p>Дати проживання</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Закрити">
              <IClose />
            </button>
          </div>
          <RangeCalendar booked={booked} value={value} onChange={change} months={wide ? 2 : 1} />
        </div>
      )}
    </div>
  );
}
