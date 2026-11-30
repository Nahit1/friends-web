"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { products, localize, type Product } from "../data/products";
import { useLang } from "../i18n/LanguageProvider";

const MAX_RESULTS = 6;

/** Küçük harfe çevirir ve Türkçe karakterleri sadeleştirir: "Köpek" -> "kopek". */
const normalize = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u");

// Her ürün için iki dildeki ad + kategori bilgisi birlikte aranır.
const searchIndex = products.map((p) => ({
  product: p,
  text: normalize(
    [
      p.title,
      p.en.title,
      p.animal === "cat" ? "kedi cat" : "kopek dog",
      { kuru: "kuru mama dry food", yas: "yas mama konserve wet canned", kum: "kedi kumu litter" }[p.type],
    ].join(" ")
  ),
}));

const productHref = (p: Product) =>
  `/${p.animal === "cat" ? "kedi" : "kopek"}/${p.id}`;

export default function ProductSearch({
  inputStyle,
  buttonStyle,
  buttonIcon,
  dropdown = "down",
}: {
  inputStyle: React.CSSProperties;
  buttonStyle: React.CSSProperties;
  buttonIcon: React.ReactNode;
  /** Sonuç listesinin açılacağı yön (footer'da yukarı). */
  dropdown?: "down" | "up";
}) {
  const router = useRouter();
  const { lang, t } = useLang();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const results = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return searchIndex
      .filter(({ text }) => words.every((w) => text.includes(w)))
      .slice(0, MAX_RESULTS)
      .map(({ product }) => product);
  }, [query]);

  const go = (p: Product | undefined) => {
    if (!p) return;
    setOpen(false);
    setQuery("");
    router.push(productHref(p));
  };

  const showList = open && query.trim().length > 0;

  return (
    <>
      <input
        type="text"
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        placeholder={t.nav.search}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            if (!results.length) return;
            const step = e.key === "ArrowDown" ? 1 : -1;
            setActive((i) => (i + step + results.length) % results.length);
          } else if (e.key === "Enter") {
            e.preventDefault();
            go(results[active]);
          } else if (e.key === "Escape") {
            setOpen(false);
          }
        }}
        style={inputStyle}
      />
      <button
        type="button"
        aria-label={t.nav.search}
        // Tıklama sırasında input odağını kaybedip listeyi kapatmasın.
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => go(results[active])}
        style={buttonStyle}
      >
        {buttonIcon}
      </button>

      {showList && (
        <ul
          id={listId}
          role="listbox"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            [dropdown === "down" ? "top" : "bottom"]: "calc(100% + 8px)",
            zIndex: 60,
            margin: 0,
            padding: "6px",
            listStyle: "none",
            backgroundColor: "white",
            borderRadius: "18px",
            boxShadow: "0 12px 32px rgba(0, 40, 100, 0.22)",
            maxHeight: "420px",
            overflowY: "auto",
            textAlign: "left",
          }}
        >
          {results.length === 0 ? (
            <li
              style={{
                padding: "14px 16px",
                color: "#888",
                fontSize: "16px",
                fontFamily: "var(--font-signika), Arial, Helvetica, sans-serif",
              }}
            >
              {t.nav.noResults}
            </li>
          ) : (
            results.map((p, i) => {
              const item = localize(p, lang);
              const selected = i === active;
              return (
                <li
                  key={p.id}
                  role="option"
                  aria-selected={selected}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(p)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "8px 10px",
                    borderRadius: "12px",
                    cursor: "pointer",
                    backgroundColor: selected ? "#eef4fb" : "transparent",
                  }}
                >
                  <Image
                    src={p.image}
                    alt=""
                    width={44}
                    height={56}
                    style={{ width: "44px", height: "56px", objectFit: "contain", flexShrink: 0 }}
                  />
                  <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                    <span
                      style={{
                        fontFamily: "var(--font-signika), Arial, Helvetica, sans-serif",
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "#064597",
                        lineHeight: 1.25,
                      }}
                    >
                      {item.title}
                    </span>
                    <span style={{ fontSize: "13px", color: "#0bbbef", marginTop: "2px" }}>
                      {p.animal === "cat" ? t.nav.cat : t.nav.dog} ·{" "}
                      {t.products.types[p.type as keyof typeof t.products.types]}
                    </span>
                  </span>
                </li>
              );
            })
          )}
        </ul>
      )}
    </>
  );
}
