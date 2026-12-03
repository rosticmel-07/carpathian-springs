import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { serviceBySlug, services } from "@/data/services";
import { locales } from "@/i18n/config";
import { uah } from "@/data/prices";
import { contours } from "@/lib/ridge";
import ClientOnly from "@/components/ClientOnly";
import SlotBooking from "@/components/service/SlotBooking";
import Carousel from "@/components/Carousel";
import { IArrow, ICheck } from "@/components/Icons";

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/poslugy/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return { title: `${s.name} — Карпатські джерела, Яремче`, description: s.lead };
}

export default async function ServicePage({ params }: PageProps<"/[locale]/poslugy/[slug]">) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <section className="sh" data-dark={s.photo ? undefined : true} aria-labelledby="svc-title">
        <svg className="rh__contours" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
          {contours(7, 10).map((d, i) => (
            <path key={i} d={d} />
          ))}
        </svg>
        <div className="wrap sh__grid">
          <div>
            <nav className="crumbs" aria-label="Шлях">
              <Link href="/uk">Головна</Link> / <Link href="/uk#water">Послуги</Link> / <span>{s.name}</span>
            </nav>
            <p className="kicker">{s.temp ? `Вода ${s.tempLabel}` : s.tempLabel ?? "На території"}</p>
            <h1 id="svc-title" className="display rh__title">
              {s.name}
            </h1>
            <p className="lead">{s.lead}</p>
            <div className="rh__cta">
              <a href="#slot" className="btn btn-glow">
                {s.slug === "restoran" ? "Забронювати столик" : "Обрати годину"} <IArrow />
              </a>
              <span className="rh__from num">{s.price ? `${uah(s.price)} ${s.priceNote}` : s.priceNote}</span>
            </div>
          </div>
          {s.photo ? (
            <div className="rh__ph">
              <Image src={s.photo} alt={s.name} fill priority sizes="(min-width: 900px) 50vw, 100vw" placeholder="blur" />
            </div>
          ) : (
            <div className="sh__dial" aria-hidden="true">
              <svg viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="88" />
                {Array.from({ length: 31 }, (_, i) => {
                  const a = (-210 + i * 8) * (Math.PI / 180);
                  const long = i % 5 === 0;
                  const r1 = long ? 70 : 76;
                  return <line key={i} x1={100 + Math.cos(a) * r1} y1={100 + Math.sin(a) * r1} x2={100 + Math.cos(a) * 82} y2={100 + Math.sin(a) * 82} data-hot={(s.temp ? 20 + i >= s.temp[0] : i > 24) || undefined} />;
                })}
              </svg>
              <span className="display num">{s.temp ? `${s.temp[1]}°` : "дрова"}</span>
              <small>{s.slug === "chan" ? "джерельна вода · трави · вогнище" : "натуральне дерево · 5–8 людей"}</small>
            </div>
          )}
        </div>
      </section>

      <section className="sec ra" aria-labelledby="svc-about">
        <div className="wrap ra__grid">
          <div>
            <p className="kicker">Як це влаштовано</p>
            <h2 className="h2" id="svc-about">
              {s.slug === "restoran" ? "Кухня" : "Що варто знати"}
            </h2>
          </div>
          <div>
            {s.text.map((p) => (
              <p className="ra__p" key={p}>
                {p}
              </p>
            ))}
            <ul className="ra__list">
              {s.terms.map((t) => (
                <li key={t}>
                  <ICheck width={16} height={16} /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {s.gallery.length > 0 && (
          <div className="wrap rg__inner">
            <Carousel label={`Фото: ${s.name}`} slide="78%" desk="33.333%" gap={14}>
              {s.gallery.map((g, i) => (
                <div className="rg__ph" key={i}>
                  <Image src={g} alt={`${s.name}, фото ${i + 1}`} fill sizes="(min-width: 900px) 33vw, 78vw" placeholder="blur" />
                </div>
              ))}
            </Carousel>
          </div>
        )}
      </section>

      <section className="sec mist2 rbk" id="slot" aria-labelledby="slot-title">
        <div className="wrap">
          <p className="kicker">Запис</p>
          <h2 className="h2" id="slot-title">
            {s.slug === "restoran" ? "Столик на вечір" : `${s.name}: вільні години`}
          </h2>
          <ClientOnly minHeight={560}>
            <SlotBooking slug={s.slug} />
          </ClientOnly>
        </div>
      </section>

      <section className="sec ro" aria-labelledby="svc-other">
        <div className="wrap">
          <p className="kicker">Ще на території</p>
          <h2 className="h2" id="svc-other">
            Інші послуги
          </h2>
          <ul className="so">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/uk/poslugy/${o.slug}`}>
                  <span className="so__ph" data-temp={o.photo ? undefined : true}>
                    {o.photo ? <Image src={o.photo} alt="" fill sizes="120px" placeholder="blur" /> : <span className="num">{o.temp ? `${o.temp[1]}°` : "дрова"}</span>}
                  </span>
                  <span>
                    <b>{o.name}</b>
                    <span className="num">{o.price ? `${uah(o.price)} ${o.priceNote}` : o.priceNote}</span>
                  </span>
                  <IArrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
