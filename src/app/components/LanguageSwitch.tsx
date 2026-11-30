"use client";

import { useEffect, useRef, useState } from "react";
import { FiCheck, FiChevronDown, FiGlobe } from "react-icons/fi";
import { useLang } from "../i18n/LanguageProvider";
import { LANGS, type Lang } from "../i18n/dictionary";

const LANG_NAMES: Record<Lang, string> = { tr: "Türkçe", en: "English" };

/**
 * Dil seçici.
 * - "light": Navbar'da arama kutusunun yanında, açılır menülü kompakt düğme;
 *   boyutu arama kutusuyla birlikte küçülür.
 * - "dark": mobil menüde, mavi zemin üstünde yan yana TR / EN.
 */
export default function LanguageSwitch({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  return variant === "light" ? <LanguageDropdown /> : <LanguageToggle />;
}

function LanguageDropdown() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="lang-dd">
      <style>{`
        .lang-dd { position: relative; font-family: var(--font-signika), Arial, Helvetica, sans-serif; }
        .lang-dd-btn {
          display: inline-flex; align-items: center; gap: 7px;
          height: 58px; padding: 0 16px;
          border-radius: 9999px; border: none; background: white;
          color: #064597; font: inherit; font-size: 20px; font-weight: 700; letter-spacing: 0.5px;
          cursor: pointer; transition: background-color 0.2s ease;
        }
        .lang-dd-btn:hover, .lang-dd-btn[aria-expanded="true"] { background: #eef4fb; }
        .lang-dd-btn:focus-visible { outline: 2px solid #0bbbef; outline-offset: 2px; }
        .lang-dd-globe { color: #0bbbef; flex-shrink: 0; }
        .lang-dd-chev { transition: transform 0.2s ease; flex-shrink: 0; }
        .lang-dd-btn[aria-expanded="true"] .lang-dd-chev { transform: rotate(180deg); }
        .lang-dd-menu {
          position: absolute; top: calc(100% + 8px); right: 0; z-index: 60;
          min-width: 160px; margin: 0; padding: 6px; list-style: none;
          background: white; border-radius: 16px; box-shadow: 0 12px 32px rgba(0, 40, 100, 0.22);
        }
        .lang-dd-menu button {
          display: flex; align-items: center; justify-content: space-between; gap: 12px;
          width: 100%; padding: 10px 14px; border: none; border-radius: 10px; background: transparent;
          color: #064597; font: inherit; font-size: 17px; font-weight: 600; text-align: left; cursor: pointer;
        }
        .lang-dd-menu button:hover { background: #eef4fb; }
        .lang-dd-menu button[aria-checked="true"] { color: #0bbbef; }
        @media (max-width: 1600px) {
          .lang-dd-btn { height: 52px; font-size: 18px; padding: 0 14px; }
        }
        @media (max-width: 1400px) {
          .lang-dd-btn { height: 44px; font-size: 16px; padding: 0 12px; gap: 5px; }
          .lang-dd-globe { width: 18px; height: 18px; }
        }
        @media (max-width: 1125px) {
          .lang-dd-btn { height: 40px; font-size: 14px; padding: 0 10px; gap: 4px; }
          .lang-dd-globe { width: 16px; height: 16px; }
        }
      `}</style>

      <button
        type="button"
        className="lang-dd-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Dil / Language: ${LANG_NAMES[lang]}`}
        onClick={() => setOpen((o) => !o)}
      >
        <FiGlobe className="lang-dd-globe" size={21} aria-hidden="true" />
        {lang.toUpperCase()}
        <FiChevronDown className="lang-dd-chev" size={16} aria-hidden="true" />
      </button>

      {open && (
        <ul className="lang-dd-menu" role="menu">
          {LANGS.map((l) => (
            <li key={l}>
              <button
                type="button"
                role="menuitemradio"
                aria-checked={l === lang}
                lang={l}
                onClick={() => {
                  setOpen(false);
                  setLang(l);
                }}
              >
                {LANG_NAMES[l]}
                {l === lang && <FiCheck size={18} aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label="Dil / Language"
      style={{
        display: "inline-flex",
        gap: "4px",
        padding: "3px",
        borderRadius: "9999px",
        background: "rgba(255, 255, 255, 0.15)",
        border: "1px solid rgba(255, 255, 255, 0.35)",
        fontFamily: "var(--font-signika), Arial, Helvetica, sans-serif",
      }}
    >
      {LANGS.map((l) => {
        const active = l === lang;
        return (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={active}
            lang={l}
            title={LANG_NAMES[l]}
            style={{
              height: "32px",
              minWidth: "46px",
              padding: "0 10px",
              border: "none",
              borderRadius: "9999px",
              font: "inherit",
              fontSize: "15px",
              fontWeight: 700,
              cursor: active ? "default" : "pointer",
              background: active ? "white" : "transparent",
              color: active ? "#064597" : "white",
            }}
          >
            {l.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
