"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FACTS, HERO } from "@/data/content";
import { photo } from "@/data/images";
import { contours, ridgeClip } from "@/lib/ridge";
import BookingBar from "./BookingBar";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const loaderOn = !document.documentElement.dataset.noloader;
    const ctx = gsap.context(() => {
      gsap.from(".hero__title .rise > span", { yPercent: 110, duration: 0.9, ease: "power3.out", stagger: 0.09, delay: loaderOn ? 2.15 : 0.1 });
      gsap.from(".hero__mark, .hero__lead, .bb", { opacity: 0, y: 14, duration: 0.7, ease: "power2.out", stagger: 0.08, delay: loaderOn ? 2.5 : 0.35 });
      gsap.fromTo(".hero__pano img", { scale: 1.08 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".hero__pano", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to(".hero__contours", { yPercent: -18, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={root} aria-labelledby="hero-title">
      <svg className="hero__contours" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
        {contours(9, 8).map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
      <div className="wrap hero__top">
        <p className="hero__mark">
          <span className="hero__dot" /> {HERO.mark}
        </p>
        <h1 id="hero-title" className="display hero__title">
          {HERO.title.map((l) => (
            <span className="rise" key={l}>
              <span>{l}</span>
            </span>
          ))}
        </h1>
        <p className="lead hero__lead">{HERO.lead}</p>
      </div>

      <div className="hero__stage">
        <div className="hero__pano" style={{ clipPath: ridgeClip(22) }}>
          <Image src={photo("basein-vechir")} alt="Басейн з підігрівом над Яремчем увечері" fill priority sizes="100vw" placeholder="blur" />
          <span className="hero__alt num" aria-hidden="true">
            48°27′ пн. ш. · басейн +26°
          </span>
        </div>
        <div className="wrap hero__barwrap">
          <BookingBar />
        </div>
      </div>

      <ul className="wrap hero__facts" aria-label="Коротко">
        {FACTS.map((f) => (
          <li key={f.k}>
            <span>{f.k}</span>
            <b>{f.v}</b>
          </li>
        ))}
      </ul>
    </section>
  );
}
