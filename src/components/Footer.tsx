import Link from "next/link";
import { BRAND, CONTACT } from "@/data/content";
import { houses } from "@/data/houses";
import { services } from "@/data/services";
import { SITE } from "@/data/site";
import { ridgePath } from "@/lib/ridge";
import { Mark } from "./Header";

export default function Footer() {
  return (
    <footer className="ft dark">
      <svg className="ft__ridge" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
        <path d={`${ridgePath()} L1000 200 L0 200 Z`} />
      </svg>
      <div className="wrap ft__grid">
        <div className="ft__brand">
          <Mark />
          <p className="display">{BRAND.name}</p>
          <p className="ft__addr">{CONTACT.address}</p>
        </div>
        <div>
          <p className="ft__h">Житло</p>
          {houses.map((h) => (
            <Link key={h.slug} href={`/uk/nomery/${h.slug}`}>
              {h.name}
            </Link>
          ))}
        </div>
        <div>
          <p className="ft__h">Послуги</p>
          {services.map((s) => (
            <Link key={s.slug} href={`/uk/poslugy/${s.slug}`}>
              {s.name}
            </Link>
          ))}
        </div>
        <div>
          <p className="ft__h">Зв&apos;язок</p>
          {CONTACT.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`} className="num">
              {p.label}
            </a>
          ))}
          {SITE.socials.instagram && <a href={SITE.socials.instagram}>Instagram</a>}
          {SITE.socials.facebook && <a href={SITE.socials.facebook}>Facebook</a>}
        </div>
      </div>
      <div className="wrap ft__base">
        <span>© {new Date().getFullYear()} {BRAND.latin}</span>
        <span>Демо-концепт сайту від Bridge Agency. Бронювання в демо не потрапляють до готелю.</span>
      </div>
    </footer>
  );
}
