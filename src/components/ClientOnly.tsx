"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const noop = () => () => {};

/** Рендер лише в браузері: дати й ціни залежать від «сьогодні», а сторінки зібрані заздалегідь. */
export default function ClientOnly({ children, minHeight = 520 }: { children: ReactNode; minHeight?: number }) {
  const client = useSyncExternalStore(noop, () => true, () => false);
  return client ? <>{children}</> : <div style={{ minHeight }} aria-busy="true" />;
}
