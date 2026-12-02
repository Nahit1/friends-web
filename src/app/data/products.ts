import raw from "./products.json";
import type { Lang } from "../i18n/dictionary";

export type Product = (typeof raw)[number];

export const products: Product[] = raw;

/** Ürünün seçili dildeki metinleri (başlık, içindekiler vb.). */
export const localize = (p: Product, lang: Lang) =>
  lang === "en" ? { ...p, ...p.en } : p;

export const productHref = (p: Product) =>
  `/${p.animal === "cat" ? "kedi" : "kopek"}/${p.id}`;

/**
 * Ürün serisinin logosu: Premium mamalar (kuru + konserve) → Premium,
 * Eco+Plus serisi → Eco+Plus, kedi kumları → logo yok.
 */
export function seriesBadge(p: Product): { src: string; alt: string } | null {
  if (p.type === "kum") return null;
  if (p.en.title.includes("Eco+Plus"))
    return { src: "/images/eco-plus.png", alt: "Eco Plus" };
  return { src: "/images/premiumlogo.png", alt: "Premium" };
}

const FLAVORS: [string, string][] = [
  ["Chicken", "Tavuklu"],
  ["Lamb", "Kuzu Etli"],
  ["Salmon", "Somonlu"],
  ["Beef", "Dana Etli"],
  ["Gourmet", "Gurme"],
];
const LITTERS: [string, string, string][] = [
  ["Marsiglia", "Marsilya Sabunlu", "Marseille Soap"],
  ["Baby Powder", "Bebek Pudralı", "Baby Powder"],
  ["Activated Carbon", "Aktif Karbonlu", "Activated Carbon"],
  ["Lavender", "Lavanta", "Lavender"],
];

/** Ana sayfa vitrinleri için iki satırlık kısa ad: "Tavuklu Yavru\nKedi Maması". */
export function shortLabel(p: Product, lang: Lang) {
  const name = p.en.title;
  if (p.type === "kum") {
    const [, tr, en] = LITTERS.find(([k]) => name.includes(k)) ?? ["", "", ""];
    return lang === "tr" ? `${tr}\nKedi Kumu` : `${en}\nCat Litter`;
  }
  const [flavorEn, flavorTr] = FLAVORS.find(([k]) => name.includes(k)) ?? ["", ""];
  const young = /Kitten|Puppy/.test(name);
  const sterilised = name.includes("Sterilised");
  const cat = p.animal === "cat";
  if (lang === "tr") {
    const stage = young ? " Yavru" : sterilised ? " Kısırlaştırılmış" : "";
    return `${flavorTr}${stage}\n${cat ? "Kedi" : "Köpek"} Maması`;
  }
  const kind = young
    ? cat ? "Kitten" : "Puppy"
    : `${sterilised ? "Sterilised " : ""}${cat ? "Cat" : "Dog"}`;
  return `${flavorEn}\n${kind} Food`;
}
