import { NextResponse } from "next/server";
import { serviceBySlug } from "@/data/services";
import { notifyService } from "@/lib/bookings";
import { isValidISO, today } from "@/lib/dates";

/** Запис на послугу (чан, джакузі, сауна, квадроцикли, столик). У демо — лише перевірка і Telegram, якщо підключено. */
export async function POST(request: Request) {
  let b: Record<string, unknown>;
  try {
    b = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const s = serviceBySlug(String(b.service ?? ""));
  const name = String(b.name ?? "").trim().slice(0, 120);
  const phone = String(b.phone ?? "").trim().slice(0, 40);
  const date = b.date;
  const time = String(b.time ?? "");
  const people = Number(b.people);
  const ok =
    s && isValidISO(date) && date >= today() && s.starts.includes(time) && name && phone.replace(/\D/g, "").length >= 9 &&
    Number.isInteger(people) && people >= s.people.min && people <= s.people.max;
  if (!ok) return NextResponse.json({ ok: false }, { status: 400 });
  await notifyService([`Запис: ${s.name}`, `${date}, ${time}, ${s.people.label.toLowerCase()}: ${people}`, `${name}, ${phone}`]);
  return NextResponse.json({ ok: true, id: `DEMO-${Date.now().toString(36).toUpperCase()}` });
}
