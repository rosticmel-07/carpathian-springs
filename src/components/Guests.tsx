"use client";

import { IMinus, IPlus } from "./Icons";

export default function Guests({ value, onChange, min = 1, max = 8, label = "Гостей", hideLabel = false }: { value: number; onChange: (n: number) => void; min?: number; max?: number; label?: string; hideLabel?: boolean }) {
  return (
    <div className="gs" role="group" aria-label={label}>
      {!hideLabel && <span className="df__k">{label}</span>}
      <div className="gs__row">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label="Менше">
          <IMinus width={16} height={16} />
        </button>
        <output className="num" aria-live="polite">
          {value}
        </output>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label="Більше">
          <IPlus width={16} height={16} />
        </button>
      </div>
    </div>
  );
}
