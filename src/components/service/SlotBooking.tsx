"use client";

import { useMemo, useState } from "react";
import { serviceBySlug, type ServiceSlug } from "@/data/services";
import { uah } from "@/data/prices";
import { addDays, fromISO, today, type ISODate } from "@/lib/dates";
import Guests from "../Guests";
import AdminCard from "../AdminCard";
import Carousel from "../Carousel";
import { IArrow, ICheck } from "../Icons";

const wd = new Intl.DateTimeFormat("uk-UA", { weekday: "short" });
const dm = new Intl.DateTimeFormat("uk-UA", { day: "numeric", month: "short" });

/** Демо-зайнятість: стабільна для дати й години, щоб календар не «стрибав». */
function busy(slug: string, date: ISODate, time: string) {
  let h = 0;
  for (const c of `${slug}${date}${time}`) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 10 < 3;
}

export default function SlotBooking({ slug }: { slug: ServiceSlug }) {
  const s = serviceBySlug(slug)!;
  const days = useMemo(() => Array.from({ length: 14 }, (_, i) => addDays(today(), i)), []);
  const [date, setDate] = useState<ISODate>(() => {
    const h = new Date().getHours();
    const free = (d: ISODate) => s.starts.some((t) => !busy(slug, d, t) && (d !== days[0] || Number(t.slice(0, 2)) > h + 1));
    return days.find(free) ?? days[1];
  });
  const [time, setTime] = useState<string | null>(null);
  const [people, setPeople] = useState(Math.min(2, s.people.max));
  const [form, setForm] = useState({ name: "", phone: "" });
  const [state, setState] = useState<"idle" | "sending" | "error" | { id: string }>("idle");

  const nowH = new Date().getHours();
  const slots = s.starts.map((t) => ({ t, off: busy(slug, date, t) || (date === days[0] && Number(t.slice(0, 2)) <= nowH + 1) }));

  const price =
    s.price === null
      ? null
      : slug === "sauna"
        ? s.price + Math.max(0, people - 5) * 50
        : slug === "kvadrotsykly"
          ? s.price * people
          : s.price;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!time) return;
    setState("sending");
    try {
      const r = await fetch("/api/service", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service: slug, date, time, people, ...form }),
      });
      const j = await r.json();
      setState(j.ok ? { id: j.id } : "error");
      if (j.ok)
        requestAnimationFrame(() => {
          const el = document.getElementById("slot");
          if (el) (window.__lenis ? window.__lenis.scrollTo(el, { offset: -20 }) : el.scrollIntoView({ behavior: "smooth" }));
        });
    } catch {
      setState("error");
    }
  };

  if (typeof state === "object") {
    return (
      <div className="rb__done">
        <div>
          <p className="rb__ok">
            <ICheck /> Записано · {state.id}
          </p>
          <h3 className="display">
            {s.name}: {dm.format(fromISO(date))}, {time}
          </h3>
          <p>Адміністратор підтвердить запис дзвінком на {form.phone}. Це демо: запис у готель не надходить.</p>
        </div>
        <div>
          <p className="rb__adm">Так запис виглядає в адміністратора:</p>
          <AdminCard
            title={`Запис: ${s.name}`}
            lines={[
              `${dm.format(fromISO(date))}, ${time}${s.slug === "restoran" ? "" : `, ${s.hours} ${s.hours === 1 ? "година" : "години"}`}`,
              `${s.people.label}: ${people}`,
              price ? `Сума: ${uah(price)}` : "",
              `${form.name}, ${form.phone}`,
            ].filter(Boolean)}
          />
        </div>
      </div>
    );
  }

  return (
    <form className="sb" onSubmit={submit}>
      <div className="sb__pick">
        <p className="sb__k">1. День</p>
        <Carousel label="Дні" slide="22%" desk="11.1%" gap={8}>
          {days.map((d) => (
            <button
              key={d}
              type="button"
              className="sb__day"
              aria-pressed={d === date}
              onClick={() => {
                setDate(d);
                setTime(null);
              }}
            >
              <small>{d === days[0] ? "сьогодні" : wd.format(fromISO(d))}</small>
              <b className="num">{fromISO(d).getDate()}</b>
              <small>{dm.format(fromISO(d)).split(" ")[1]}</small>
            </button>
          ))}
        </Carousel>

        <p className="sb__k">2. Початок{s.slug === "restoran" ? "" : `, ${s.hours} ${s.hours === 1 ? "година" : "години"}`}</p>
        <div className="sb__times" role="radiogroup" aria-label="Час">
          {slots.map(({ t, off }) => (
            <button key={t} type="button" role="radio" aria-checked={t === time} disabled={off} className="sb__time num" onClick={() => setTime(t)}>
              {t}
            </button>
          ))}
        </div>
        <p className="sb__legend">Закреслені — уже зайняті або минули.</p>

        <p className="sb__k">3. {s.people.label}</p>
        <Guests value={people} onChange={setPeople} min={s.people.min} max={s.people.max} label={s.people.label} hideLabel />
      </div>

      <div className="sb__sum">
        <p className="rb__k">Ваш запис</p>
        <p className="rb__dates display">
          {dm.format(fromISO(date))}
          {time ? `, ${time}` : ""}
        </p>
        <p className="rb__total">
          <span>{s.price === null ? s.priceNote : s.priceNote}</span>
          <b className="num">{price ? uah(price) : "за меню"}</b>
        </p>
        <div className="rb__fields">
          <div className="field">
            <label htmlFor="sb-name">Ім&apos;я</label>
            <input id="sb-name" required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="sb-phone">Телефон</label>
            <input id="sb-phone" required type="tel" inputMode="tel" autoComplete="tel" placeholder="+38 0__ ___ __ __" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
        </div>
        {state === "error" && <p className="rb__err">Не вдалося надіслати. Спробуйте ще раз або зателефонуйте.</p>}
        <button type="submit" className="btn btn-glow rb__go" disabled={!time || state === "sending"}>
          {state === "sending" ? "Надсилаємо…" : time ? "Записатися" : "Оберіть час"} <IArrow />
        </button>
        <p className="rb__fine">
          <span className="demo-tag">Демо</span> Вільні години в демо згенеровані.
        </p>
      </div>
    </form>
  );
}
