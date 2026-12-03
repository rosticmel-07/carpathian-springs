"use client";

import { useState } from "react";
import type { HouseSlug } from "@/data/houses";
import { houseBySlug } from "@/data/houses";
import { nightsFor, SEASONS, uah } from "@/data/prices";
import { fromISO, nightsBetween, overlaps } from "@/lib/dates";
import { setQuery, useStayQuery } from "@/lib/query";
import RangeCalendar from "../RangeCalendar";
import Guests from "../Guests";
import AdminCard from "../AdminCard";
import { useAvailability } from "../useAvailability";
import { shortDate } from "../DatesField";
import { IArrow, ICheck } from "../Icons";

const day = new Intl.DateTimeFormat("uk-UA", { weekday: "short", day: "numeric", month: "short" });
const plural = (n: number) => (n === 1 ? "ніч" : n < 5 ? "ночі" : "ночей");

export default function RoomBooking({ slug }: { slug: HouseSlug }) {
  const h = houseBySlug(slug)!;
  const q = useStayQuery();
  const { data, reload } = useAvailability();
  const booked = data?.houses[slug] ?? [];
  const [form, setForm] = useState({ name: "", phone: "", comment: "" });
  const [state, setState] = useState<"idle" | "sending" | "taken" | "error" | { id: string }>("idle");

  const has = Boolean(q.from && q.to);
  const nights = has ? nightsFor(h.rates, q.from!, q.to!) : [];
  const unknown = nights.some((n) => n.price === null);
  const total = unknown ? null : nights.reduce((s, n) => s + (n.price ?? 0), 0);
  const promoNights = nights.filter((n) => n.promo).length;
  const clash = has && booked.some((r) => overlaps(r, { from: q.from!, to: q.to! }));
  const max = h.guests + h.extra;
  const guests = Math.min(q.g, max);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!has || clash) return;
    setState("sending");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ house: slug, from: q.from, to: q.to, guests, ...form }),
      });
      const j = await res.json();
      if (j.ok) {
        setState({ id: j.id });
        requestAnimationFrame(() => {
          const el = document.getElementById("booking");
          if (el) (window.__lenis ? window.__lenis.scrollTo(el, { offset: -20 }) : el.scrollIntoView({ behavior: "smooth" }));
        });
        reload();
      } else setState(res.status === 409 ? "taken" : "error");
    } catch {
      setState("error");
    }
  };

  if (typeof state === "object") {
    const n = nightsBetween(q.from!, q.to!);
    return (
      <div className="rb__done">
        <div>
          <p className="rb__ok">
            <ICheck /> Заявку прийнято · {state.id}
          </p>
          <h3 className="display">Дякуємо, {form.name.split(" ")[0]}! Дати за вами.</h3>
          <p>
            Адміністратор зателефонує на {form.phone}, щоб підтвердити заїзд о 14:00 і, якщо потрібно, трансфер. Це демо: справжня заявка в готель не надходить.
          </p>
        </div>
        <div>
          <p className="rb__adm">Так заявка виглядає в адміністратора:</p>
          <AdminCard
            title={`Нова заявка: ${h.name}`}
            lines={[
              `${shortDate(q.from)} → ${shortDate(q.to)}, ${n} ${plural(n)}, гостей: ${guests}`,
              total ? `Сума: ${uah(total)}${promoNights ? " (з акцією −20%)" : ""}` : "Сума: уточнити",
              `${form.name}, ${form.phone}`,
              form.comment ? `Побажання: ${form.comment}` : "",
            ].filter(Boolean)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="rb">
      <div className="rb__cal">
        <div className="rb__calhead">
          <Guests value={guests} onChange={(g) => setQuery({ g })} max={max} label={`Гостей (до ${max})`} />
          <span className="rb__legend">Сірі дні — уже зайняті. Дані оновлюються кожні 30 секунд.</span>
        </div>
        <RangeCalendar booked={booked} value={{ from: q.from, to: q.to }} onChange={(v) => { setQuery({ from: v.from, to: v.to }); if (state !== "idle") setState("idle"); }} />
      </div>

      <form className="rb__sum" onSubmit={submit}>
        <p className="rb__k">Ваше проживання</p>
        {has ? (
          <>
            <p className="rb__dates display">
              {shortDate(q.from)} — {shortDate(q.to)}
            </p>
            <ul className="rb__nights num">
              {nights.slice(0, 7).map((n) => (
                <li key={n.date}>
                  <span>{day.format(fromISO(n.date))}</span>
                  <span>
                    {n.promo && <s>{uah(h.rates.autumn)}</s>} {n.price ? uah(n.price) : "—"}
                  </span>
                </li>
              ))}
              {nights.length > 7 && <li className="rb__more">… ще {nights.length - 7} {plural(nights.length - 7)}</li>}
            </ul>
            <p className="rb__total">
              <span>Разом, сніданок включено</span>
              <b className="num">{total ? uah(total) : "уточнить адміністратор"}</b>
            </p>
            {promoNights > 0 && <p className="rb__promo">−20% на {promoNights} {plural(promoNights)} до 25.12 вже враховано</p>}
            {unknown && <p className="rb__promo">Ціни на ці дати ще немає на сайті готелю — назвемо при підтвердженні.</p>}
            {clash && <p className="rb__err">Частина цих ночей уже зайнята. Оберіть інші дати в календарі.</p>}
          </>
        ) : (
          <>
            <p className="rb__dates display">Оберіть дати</p>
            <ul className="rb__seasons num">
              {SEASONS.map((s) => (
                <li key={s.key}>
                  <span>{s.label}</span>
                  <span>{uah(h.rates[s.key])}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="rb__fields">
          <div className="field">
            <label htmlFor="rb-name">Ім&apos;я</label>
            <input id="rb-name" required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="rb-phone">Телефон</label>
            <input id="rb-phone" required type="tel" inputMode="tel" autoComplete="tel" placeholder="+38 0__ ___ __ __" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="rb-c">Побажання (необов&apos;язково)</label>
            <textarea id="rb-c" placeholder="Час приїзду, трансфер, дитяче ліжко, тварина" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} />
          </div>
        </div>
        {state === "taken" && <p className="rb__err">Поки ви обирали, ці дати забронювали. Календар оновлено.</p>}
        {state === "error" && <p className="rb__err">Не вдалося надіслати. Спробуйте ще раз або зателефонуйте.</p>}
        <button type="submit" className="btn btn-glow rb__go" disabled={!has || clash || state === "sending"}>
          {state === "sending" ? "Надсилаємо…" : has ? "Забронювати" : "Спершу оберіть дати"} <IArrow />
        </button>
        <p className="rb__fine">
          <span className="demo-tag">Демо</span> Бронювання підтверджує адміністратор телефоном.
        </p>
      </form>
    </div>
  );
}
