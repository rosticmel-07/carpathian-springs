"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { houses, WHO, type Who } from "@/data/houses";
import { STAY } from "@/data/content";
import { tonight, totalFor, uah } from "@/data/prices";
import { addDays, nightsBetween, overlaps, today } from "@/lib/dates";
import { qs, useStayQuery } from "@/lib/query";
import { useAvailability } from "../useAvailability";
import { IArrow } from "../Icons";
import ClientOnly from "../ClientOnly";

export default function Stay() {
  const q = useStayQuery();
  const { data } = useAvailability();
  const [who, setWho] = useState<Who | "all">("all");
  const has = Boolean(q.from && q.to);
  const nights = has ? nightsBetween(q.from!, q.to!) : 0;
  const day = today();

  const list = houses
    .filter((h) => who === "all" || h.who.includes(who))
    .map((h) => {
      const fits = h.guests + h.extra >= q.g;
      const busy = has && data ? data.houses[h.slug]?.some((r) => overlaps(r, { from: q.from!, to: q.to! })) : false;
      return { h, fits, busy };
    })
    .sort((a, b) => Number(b.fits && !b.busy) - Number(a.fits && !a.busy));

  return (
    <section className="sec stay" id="stay" aria-labelledby="stay-title">
      <div className="wrap">
        <div className="stay__head">
          <div>
            <p className="kicker">{STAY.kicker}</p>
            <h2 className="h2" id="stay-title">
              {STAY.title}
            </h2>
          </div>
          <div className="chips" role="radiogroup" aria-label="Для кого">
            {WHO.map((w) => (
              <button key={w.key} type="button" role="radio" aria-checked={who === w.key} className="chip" onClick={() => setWho(w.key)}>
                {w.label}
              </button>
            ))}
          </div>
        </div>

        <p className="stay__note" aria-live="polite">
          {has
            ? `Ціни на ${nights} ${nights === 1 ? "ніч" : nights < 5 ? "ночі" : "ночей"} для ${q.g} ${q.g === 1 ? "гостя" : "гостей"}, сніданок включено.`
            : "Ціна за ніч на найближчу дату. Оберіть дати вгорі — і покажемо суму за весь відпочинок."}
        </p>

        <ClientOnly minHeight={1400}>
        <ul className="stay__grid" key={who}>
          {list.map(({ h, fits, busy }, i) => {
            const total = has ? totalFor(h.rates, q.from!, q.to!) : null;
            const n = tonight(h.rates, day) ?? tonight(h.rates, addDays(day, 1));
            const off = !fits || busy;
            return (
              <li key={h.slug} className="room" data-off={off || undefined} data-wide={i === 0 || undefined}>
                <Link href={`/uk/nomery/${h.slug}${qs(q)}#booking`} className="room__link">
                  <div className="room__ph">
                    <Image src={h.cover} alt={h.name} fill sizes="(min-width: 900px) 40vw, 92vw" placeholder="blur" />
                    {h.count > 1 && <span className="room__count">{h.count} на території</span>}
                  </div>
                  <div className="room__body">
                    <p className="room__kind">{h.kind}</p>
                    <h3 className="room__name display">{h.name}</h3>
                    <p className="room__tag">{h.tagline}</p>
                    <ul className="room__spec num">
                      <li>{h.area} м²</li>
                      <li>
                        {h.guests}
                        {h.extra ? `+${h.extra}` : ""} гост.
                      </li>
                      <li>
                        {h.bedrooms} {h.bedrooms === 1 ? "спальня" : "спальні"}
                      </li>
                    </ul>
                    <div className="room__price">
                      {busy ? (
                        <span className="room__flag">На ці дати зайнято — подивіться сусідні дні</span>
                      ) : !fits ? (
                        <span className="room__flag">До {h.guests + h.extra} гостей</span>
                      ) : has ? (
                        total ? (
                          <>
                            <b className="num">{uah(total)}</b>
                            <span>за {nights} {nights === 1 ? "ніч" : nights < 5 ? "ночі" : "ночей"}</span>
                          </>
                        ) : (
                          <span className="room__flag">Ціну на ці дати назве адміністратор</span>
                        )
                      ) : n?.price ? (
                        <>
                          <b className="num">{uah(n.price)}</b>
                          <span>
                            за ніч{n.promo && <em> −20% до 25.12</em>}
                          </span>
                        </>
                      ) : (
                        <span>Ціна — у адміністратора</span>
                      )}
                      <IArrow className="room__arr" />
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
        </ClientOnly>
      </div>
    </section>
  );
}
