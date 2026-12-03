"use client";

import { Children, useCallback, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";

type Props = {
  children: ReactNode;
  slide?: string;
  desk?: string;
  gap?: number;
  label: string;
  loop?: boolean;
};

/** Свайпер на Embla: свайп, стрілки, лічильник. Нічого не вилазить за контейнер. */
export default function Carousel({ children, slide = "86%", desk = "33.333%", gap = 16, label, loop = false }: Props) {
  const [ref, api] = useEmblaCarousel({ align: "start", loop, containScroll: "trimSnaps" });
  const [state, setState] = useState({ prev: false, next: false, i: 0, n: 0 });
  const items = Children.toArray(children);

  const sync = useCallback(() => {
    if (!api) return;
    setState({ prev: api.canScrollPrev(), next: api.canScrollNext(), i: api.selectedScrollSnap(), n: api.scrollSnapList().length });
  }, [api]);

  useEffect(() => {
    if (!api) return;
    queueMicrotask(sync);
    api.on("select", sync).on("reInit", sync);
    return () => {
      api.off("select", sync).off("reInit", sync);
    };
  }, [api, sync]);

  const style = { "--slide": slide, "--desk": desk, "--gap": `${gap}px` } as CSSProperties;

  return (
    <div className="car" style={style} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="car__view" ref={ref}>
        <div className="car__track">
          {items.map((c, i) => (
            <div className="car__slide" key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} з ${items.length}`}>
              {c}
            </div>
          ))}
        </div>
      </div>
      {state.n > 1 && (
        <div className="car__nav">
          <button type="button" className="car__btn" onClick={() => api?.scrollPrev()} disabled={!state.prev} aria-label="Назад">
            <Arrow d="M15 6l-6 6 6 6" />
          </button>
          <button type="button" className="car__btn" onClick={() => api?.scrollNext()} disabled={!state.next} aria-label="Далі">
            <Arrow d="M9 6l6 6-6 6" />
          </button>
          <span className="car__count num" aria-live="polite">
            {String(state.i + 1).padStart(2, "0")} / {String(state.n).padStart(2, "0")}
          </span>
        </div>
      )}
    </div>
  );
}

function Arrow({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
