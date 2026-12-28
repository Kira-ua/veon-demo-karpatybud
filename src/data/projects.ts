// The one source of project facts. Prices and areas: veon/client.json C-006…C-013, rooms: ux/demo-home.md.
// Tower and diagram heights are always computed from these numbers.
import type { ImageMetadata } from "astro";
import clover from "../assets/clover-new-1-1.jpg";
import kamino from "../assets/kamino-new-2-1.jpg";
import fenix from "../assets/fenix-aframe-3.jpg";
import bruno from "../assets/bruno-2.1.jpg";
import mriya from "../assets/mriya-3.1.jpg";
import oktava from "../assets/oktava-5.jpg";
import buk from "../assets/buk-1.jpg";
import nordis from "../assets/nordis-new-2.jpg";
import nordisPlan from "../assets/nordis-plan-1.jpg";

export type Level = "karkas" | "plus" | "turnkey";

/** Building order: from the ground up. */
export const levels: { id: Level; name: string }[] = [
  { id: "karkas", name: "Каркас" },
  { id: "plus", name: "Каркас +" },
  { id: "turnkey", name: "Під ключ" },
];

export interface Project {
  slug: string;
  name: string;
  area: number;
  rooms: number;
  /** `null` for the modular house, which is sold turnkey only. */
  prices: { karkas: number | null; plus: number | null; turnkey: number };
  image: ImageMetadata;
  plan?: { image: ImageMetadata; caption: string };
}

export const projects: Project[] = [
  { slug: "clover", name: "Кловер", area: 34, rooms: 2, prices: { karkas: null, plus: null, turnkey: 1978624 }, image: clover },
  { slug: "kamino", name: "Каміно", area: 58, rooms: 2, prices: { karkas: 1499300, plus: 2417000, turnkey: 3584000 }, image: kamino },
  { slug: "fenix", name: "Фенікс", area: 72, rooms: 2, prices: { karkas: 1475330, plus: 2573980, turnkey: 3452900 }, image: fenix },
  { slug: "bruno", name: "Бруно", area: 75, rooms: 2, prices: { karkas: 1945000, plus: 3448000, turnkey: 4446000 }, image: bruno },
  { slug: "mriya", name: "Мрія", area: 108, rooms: 4, prices: { karkas: 2437540, plus: 4186080, turnkey: 6077500 }, image: mriya },
  { slug: "oktava", name: "Октава", area: 108, rooms: 3, prices: { karkas: 2559700, plus: 4324248, turnkey: 6262650 }, image: oktava },
  { slug: "buk", name: "Бук", area: 144, rooms: 3, prices: { karkas: 2749550, plus: 4693890, turnkey: 5780450 }, image: buk },
  { slug: "nordis", name: "Нордіс", area: 148, rooms: 3, prices: { karkas: 2299700, plus: 4910500, turnkey: 6720700 }, image: nordis,
    plan: { image: nordisPlan, caption: "План першого поверху, 9,56 × 10,97 м" } },
];

export const heroProject = projects.find((p) => p.slug === "nordis")!;
export const maxPrice = Math.max(...projects.map((p) => p.prices.turnkey));

const NBSP = "\u00a0";
export const uah = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, NBSP) + NBSP + "грн";
export const roomsLabel = (n: number) => `${n}${NBSP}${n === 1 ? "кімната" : n < 5 ? "кімнати" : "кімнат"}`;
export const areaLabel = (n: number) => `${n}${NBSP}м²`;

export interface Floor { level: Level; name: string; price: number; /** What this level adds to the sum below it. */ adds: number }

/** Floors from the ground up; the modular house has a single one. */
export function floors(p: Project): Floor[] {
  let below = 0;
  const out: Floor[] = [];
  for (const { id, name } of levels) {
    const price = p.prices[id];
    if (price === null) continue;
    out.push({ level: id, name, price, adds: price - below });
    below = price;
  }
  return out;
}
