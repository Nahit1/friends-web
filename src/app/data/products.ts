import raw from "./products.json";
import type { Lang } from "../i18n/dictionary";

export type Product = (typeof raw)[number];

export const products: Product[] = raw;

/** Ürünün seçili dildeki metinleri (başlık, içindekiler vb.). */
export const localize = (p: Product, lang: Lang) =>
  lang === "en" ? { ...p, ...p.en } : p;
