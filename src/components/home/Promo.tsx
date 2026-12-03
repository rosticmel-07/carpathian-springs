"use client";

import { useSyncExternalStore } from "react";
import { PROMO } from "@/data/prices";
import { today } from "@/lib/dates";

/** Стрічка акції з їхньої головної: −20% на всі номери до 25.12. Зникає сама після 24.12. */
export default function Promo() {
  const on = useSyncExternalStore(
    () => () => {},
    () => today() <= PROMO.until,
    () => true,
  );
  if (!on) return null;
  return (
    <div className="promo">
      <div className="wrap promo__in">
        <b className="num">−20%</b>
        <span>на всі категорії номерів до 25 грудня. Знижка вже врахована в цінах нижче.</span>
      </div>
    </div>
  );
}
