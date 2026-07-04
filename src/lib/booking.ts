import type { Booking } from "@/types";
import { uid } from "@/lib/utils";

const STORAGE_KEY = "barber:bookings";

export interface DateOption {
  iso: string;
  weekday: string;
  day: string;
  month: string;
}

/** Gera os próximos `count` dias úteis (Seg–Sáb), pulando domingos. */
export function getDateOptions(count = 14): DateOption[] {
  const options: DateOption[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  while (options.length < count) {
    if (cursor.getDay() !== 0) {
      options.push({
        iso: toISODate(cursor),
        weekday: cursor.toLocaleDateString("pt-BR", { weekday: "short" }).replaceAll(".", ""),
        day: String(cursor.getDate()).padStart(2, "0"),
        month: cursor.toLocaleDateString("pt-BR", { month: "short" }).replaceAll(".", ""),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return options;
}

function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Todos os horários possíveis de atendimento (09:00–19:30, de 30 em 30min). */
export const TIME_SLOTS: string[] = (() => {
  const slots: string[] = [];
  for (let h = 9; h <= 19; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
    if (h < 19) slots.push(`${String(h).padStart(2, "0")}:30`);
  }
  return slots;
})();

/** Hash determinístico simples (para simular ocupação estável por dia/unidade). */
function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Simula disponibilidade: alguns horários aparecem como ocupados de forma
 * estável (mesmo resultado para a mesma unidade/dia). Horários já agendados
 * localmente também ficam indisponíveis.
 */
export function getSlotAvailability(
  shopId: string,
  isoDate: string,
  barberId: string | null
): Record<string, boolean> {
  const booked = new Set(
    getBookings()
      .filter((b) => b.shopId === shopId && b.date === isoDate && (!barberId || b.barberId === barberId))
      .map((b) => b.time)
  );

  const map: Record<string, boolean> = {};
  for (const time of TIME_SLOTS) {
    if (booked.has(time)) {
      map[time] = false;
      continue;
    }
    // ~30% dos horários simulados como ocupados, de forma determinística.
    const seed = hash(`${shopId}|${isoDate}|${barberId ?? "any"}|${time}`);
    map[time] = seed % 10 > 2;
  }
  return map;
}

/* ------------------------------------------------------------------ */
/*  Persistência (localStorage)                                        */
/* ------------------------------------------------------------------ */
export function getBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Booking[]) : [];
  } catch {
    return [];
  }
}

export function saveBooking(data: Omit<Booking, "id" | "createdAt">): Booking {
  const booking: Booking = {
    ...data,
    id: uid("bk"),
    createdAt: new Date().toISOString(),
  };
  const all = getBookings();
  all.push(booking);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    /* armazenamento indisponível — segue sem persistir */
  }
  return booking;
}
