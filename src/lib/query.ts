"use client";

import { useSyncExternalStore } from "react";
import { isValidISO, type ISODate } from "./dates";

/** Дати й гості, обрані в панелі бронювання, — спільні для головної і сторінок номерів. */
export type StayQuery = { from?: ISODate; to?: ISODate; g: number };

let state: StayQuery = { g: 2 };
let ready = false;
const subs = new Set<() => void>();

function init() {
  if (ready || typeof window === "undefined") return;
  ready = true;
  const p = new URLSearchParams(location.search);
  const from = p.get("from");
  const to = p.get("to");
  const g = Number(p.get("g"));
  state = {
    from: isValidISO(from) ? from : undefined,
    to: isValidISO(to) ? to : undefined,
    g: g >= 1 && g <= 8 ? g : 2,
  };
}

export function setQuery(next: Partial<StayQuery>) {
  init();
  state = { ...state, ...next };
  const p = new URLSearchParams(location.search);
  for (const k of ["from", "to", "g"] as const) {
    const v = state[k];
    if (v) p.set(k, String(v));
    else p.delete(k);
  }
  history.replaceState(history.state, "", `${location.pathname}?${p}${location.hash}`);
  subs.forEach((f) => f());
}

const SERVER: StayQuery = { g: 2 };

export function useStayQuery(): StayQuery {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => {
      init();
      return state;
    },
    () => SERVER,
  );
}

export const qs = (q: StayQuery) => {
  const p = new URLSearchParams();
  if (q.from && q.to) {
    p.set("from", q.from);
    p.set("to", q.to);
  }
  p.set("g", String(q.g));
  return `?${p}`;
};
