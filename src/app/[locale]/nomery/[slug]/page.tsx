import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { houseBySlug, houses } from "@/data/houses";
import { locales } from "@/i18n/config";
import { uah } from "@/data/prices";
import { contours } from "@/lib/ridge";
import Carousel from "@/components/Carousel";
import ClientOnly from "@/components/ClientOnly";
import RoomBooking from "@/components/room/RoomBooking";
import MobileBar from "@/components/room/MobileBar";
import { IArrow, ICheck } from "@/components/Icons";

export function generateStaticParams() {
  return locales.flatMap((locale) => houses.map((h) => ({ locale, slug: h.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/nomery/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const h = houseBySlug(slug);
  if (!h) return {};
  return { title: `${h.name} — Карпатські джерела, Яремче`, description: h.tagline };
}

export default async function RoomPage({ params }: PageProps<"/[locale]/nomery/[slug]">) {
  const { slug } = await params;
  const h = houseBySlug(slug);
  if (!h) notFound();
  const others = houses.filter((o) => o.slug !== h.slug);
  const from = Math.min(h.rates.autumn, h.rates.january);

  return (
    <>
      <section className="rh" aria-labelledby="room-title">
        <svg className="rh__contours" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
          {contours(7, 10).map((d, i) => (
            <path key={i} d={d} />
          ))}
        </svg>
        <div className="wrap rh__grid">
          <div className="rh__text">
            <nav className="crumbs" aria-label="Шлях">
              <Link href="/uk">Головна</Link> / <Link href="/uk#stay">Житло</Link> / <span>{h.short}</span>
            </nav>
            <p className="kicker">{h.kind}{h.count > 1 ? ` · ${h.count} на території` : ""}</p>
            <h1 id="room-title" className="display rh__title">
              {h.name}
            </h1>
            <p className="lead">{h.tagline}</p>
            <dl className="rh__spec num">
              <div>
                <dt>Площа</dt>
                <dd>{h.area} м²</dd>
              </div>
              <div>
                <dt>Гостей</dt>
                <dd>
                  {h.guests}
                  {h.extra ? ` + ${h.extra}` : ""}
                </dd>
              </div>
              <div>
                <dt>Спалень</dt>
                <dd>{h.bedrooms}</dd>
              </div>
              <div>
                <dt>Вид</dt>
                <dd>{h.view}</dd>
              </div>
            </dl>
            <div className="rh__cta">
              <a href="#booking" className="btn btn-glow">
                Обрати дати <IArrow />
              </a>
              <span className="rh__from num">від {uah(from)} за ніч</span>
            </div>
          </div>
          <div className="rh__ph">
            <Image src={h.cover} alt={h.name} fill priority sizes="(min-width: 900px) 52vw, 100vw" placeholder="blur" />
          </div>
        </div>
      </section>

      <section className="sec rg" aria-label="Фото">
        <div className="wrap">
          <Carousel label={`Фото: ${h.name}`} slide="86%" desk="40%" gap={14}>
            {h.gallery.map((g, i) => (
              <div className="rg__ph" key={i}>
                <Image src={g} alt={`${h.name}, фото ${i + 2}`} fill sizes="(min-width: 900px) 40vw, 86vw" placeholder="blur" />
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      <section className="sec ra" aria-labelledby="about-title">
        <div className="wrap ra__grid">
          <div>
            <p className="kicker">Про {h.kind === "Глемпінг" ? "купол" : h.kind === "Окремий будинок" ? "будинок" : "номер"}</p>
            <h2 className="h2" id="about-title">
              Що всередині
            </h2>
          </div>
          <div>
            {h.description.map((p) => (
              <p className="ra__p" key={p}>
                {p}
              </p>
            ))}
            <ul className="ra__list">
              {h.amenities.map((a) => (
                <li key={a}>
                  <ICheck width={16} height={16} /> {a}
                </li>
              ))}
            </ul>
            <p className="ra__note">Заїзд з 14:00, виїзд до 12:00. Басейн з підігрівом, Wi‑Fi і стоянка — для всіх гостей.</p>
          </div>
        </div>
      </section>

      <section className="sec mist2 rbk" id="booking" aria-labelledby="book-title">
        <div className="wrap">
          <p className="kicker">Бронювання</p>
          <h2 className="h2" id="book-title">
            Вільні дати — {h.short.toLowerCase()}
          </h2>
          <Suspense>
            <ClientOnly minHeight={640}>
              <RoomBooking slug={h.slug} />
            </ClientOnly>
          </Suspense>
        </div>
      </section>

      <section className="sec ro" aria-labelledby="other-title">
        <div className="wrap">
          <p className="kicker">Ще на схилі</p>
          <h2 className="h2" id="other-title">
            Інше житло
          </h2>
          <Carousel label="Інше житло" slide="78%" desk="28%" gap={16}>
            {others.map((o) => (
              <Link key={o.slug} href={`/uk/nomery/${o.slug}`} className="ro__card">
                <div className="ro__ph">
                  <Image src={o.cover} alt={o.name} fill sizes="(min-width: 900px) 28vw, 78vw" placeholder="blur" />
                </div>
                <p className="ro__kind">{o.kind}</p>
                <p className="ro__name display">{o.name}</p>
                <p className="ro__meta num">
                  {o.area} м² · від {uah(Math.min(o.rates.autumn, o.rates.january))}
                </p>
              </Link>
            ))}
          </Carousel>
        </div>
      </section>
      <Suspense>
        <MobileBar slug={h.slug} />
      </Suspense>
    </>
  );
}
