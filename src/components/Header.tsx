"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT } from "@/data/content";
import { IClose, IMenu, IPhone } from "./Icons";

const NAV = [
  { href: "/uk#stay", label: "Житло" },
  { href: "/uk#water", label: "Чан і сауна" },
  { href: "/uk#near", label: "Що поруч" },
  { href: "/uk/poslugy/restoran", label: "Ресторан" },
  { href: "/uk#road", label: "Контакти" },
];

export default function Header() {
  const path = usePathname();
  const home = path === "/uk" || path === "/uk/";
  const [solid, setSolid] = useState(!home);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setSolid(!home || window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [home]);

  useEffect(() => {
    queueMicrotask(() => setOpen(false));
  }, [path]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="hd" data-solid={solid || undefined} data-open={open || undefined}>
      <div className="hd__in">
        <Link href="/uk" className="hd__brand" aria-label="Карпатські джерела — на головну">
          <Mark />
          <span>
            Карпатські джерела
            <small>Яремче · 984 м</small>
          </span>
        </Link>
        <nav className="hd__nav" aria-label="Розділи">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <a className="hd__tel" href={`tel:${CONTACT.phones[0].tel}`}>
          <IPhone width={16} height={16} />
          <span className="num">{CONTACT.phones[0].label}</span>
        </a>
        <Link href="/uk#book" className="btn btn-glow hd__cta">
          Забронювати
        </Link>
        <button type="button" className="hd__burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Закрити меню" : "Меню"}>
          {open ? <IClose /> : <IMenu />}
        </button>
      </div>
      <div className="hd__drawer" hidden={!open}>
        <nav aria-label="Меню">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hd__drawer-foot">
          {CONTACT.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`} className="num">
              {p.label}
            </a>
          ))}
          <Link href="/uk#book" className="btn btn-glow" onClick={() => setOpen(false)}>
            Забронювати
          </Link>
        </div>
      </div>
    </header>
  );
}

/** Знак: хребет над хвилею джерела. */
export function Mark() {
  return (
    <svg className="mark" width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <circle cx="17" cy="17" r="16" stroke="currentColor" strokeWidth="1" />
      <path d="M4 20l6-6 4 3 6-8 5 6 5-2" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M8 25c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" stroke="var(--glow)" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
