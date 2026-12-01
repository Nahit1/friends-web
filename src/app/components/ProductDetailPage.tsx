"use client";

import Image from "next/image";
import { useState, use, useEffect } from "react";
import { notFound } from "next/navigation";
import { FiPlus, FiMinus, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { products, localize } from "../data/products";
import { useLang } from "../i18n/LanguageProvider";

type AccordionKey =
  "aciklama" | "icindekiler" | "analitikBilesenler" | "besleyiciIlaveler";

const ACCORDION_KEYS: AccordionKey[] = [
  "aciklama",
  "icindekiler",
  "analitikBilesenler",
  "besleyiciIlaveler",
];

const FEATURE_ICONS = [
  "/images/Asset 1.svg",
  "/images/Asset 2.svg",
  "/images/Asset 3.svg",
  "/images/Asset 4.svg",
  "/images/Asset 5.svg",
  "/images/Asset 6.svg",
];

export default function ProductDetailPage({
  animal,
  params,
}: {
  animal: "cat" | "dog";
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { lang, t } = useLang();
  const found = products.find(
    (p) => String(p.id) === id && p.animal === animal,
  );
  const product = found ? localize(found, lang) : undefined;

  const [openKey, setOpenKey] = useState<AccordionKey | null>("aciklama");
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const prev = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      document.documentElement.style.scrollBehavior = prev;
    });
  }, []);

  if (!product) notFound();

  // ÜrünDetayGörselleri klasöründeki kare tanıtım görselleri (kendi zeminleri var).
  const galleryImages = product.gallery;
  const why = t.products.why[product.type as keyof typeof t.products.why];

  const toggle = (k: AccordionKey) => setOpenKey(openKey === k ? null : k);

  return (
    <>
      <Navbar />

      <main style={{ backgroundColor: "white" }}>
        <style>{`
          .detail-top {
            max-width: 1420px;
            margin: 0 auto;
            padding: 250px 24px 40px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 60px;
            align-items: start;
          }
          .detail-image-card {
            position: relative;
            background: white;
            border: 1px solid #f0f0f0;
            border-radius: 24px;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            aspect-ratio: 1 / 1;
            max-height: 660px;
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
          }
          .detail-image-card img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .detail-arrow {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: white;
            border: 1px solid #e0e0e0;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
            color: #064597;
            transition: background-color 0.2s ease, color 0.2s ease,
              transform 0.2s ease;
            z-index: 2;
          }
          .detail-arrow:hover {
            background: #0bbbef;
            color: white;
            transform: translateY(-50%) scale(1.05);
          }
          .detail-arrow-left { left: 18px; }
          .detail-arrow-right { right: 18px; }
          .detail-thumbs {
            display: flex;
            gap: 14px;
            margin-top: 22px;
          }
          .detail-thumb {
            /* Her zaman 4'lü sıra genişliği; az görselli ürünlerde (kum) kutular büyümesin. */
            flex: 0 0 calc((100% - 3 * 14px) / 4);
            min-width: 0;
            background: white;
            border: 1px solid #f0f0f0;
            border-radius: 14px;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            aspect-ratio: 1 / 1;
            cursor: pointer;
            transition: border-color 0.2s ease;
          }
          .detail-thumb:hover { border-color: #0bbbef; }
          .detail-thumb.is-active {
            border-color: #0bbbef;
            box-shadow: 0 0 0 2px rgba(11, 187, 239, 0.25);
          }
          .detail-thumb img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .detail-title {
            font-family: var(--font-signika), Arial, Helvetica, sans-serif;
            font-size: 44px;
            font-weight: 400;
            color: #404040;
            line-height: 1.25;
            margin-bottom: 60px;
          }
          .detail-badges {
            display: flex;
            align-items: center;
            gap: 50px;
            margin-bottom: 60px;
          }
          .detail-accordion {
            display: flex;
            flex-direction: column;
            gap: 16px;
          }
          .acc-item {
            border: 1px solid #e8e8e8;
            border-radius: 24px;
            background: #ececec;
            overflow: hidden;
          }
          .acc-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            min-height: 85px;
            padding: 0 36px;
            cursor: pointer;
            background: #ececec;
            border: none;
            width: 100%;
            text-align: left;
            font-family: inherit;
          }
          .acc-title {
            font-size: 18px;
            color: #4f4f4f;
            font-weight: 700;
          }
          .acc-icon {
            color: #535353;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .acc-icon svg {
            stroke-width: 3.5;
          }
          .acc-body {
            padding: 0 36px 22px;
            font-size: 15px;
            color: #4f4f4f;
            line-height: 1.6;
          }

          .friends-section {
            background: #ececec;
            margin-top: 160px;
            padding-bottom: 60px;
          }
          .friends-inner {
            max-width: 1420px;
            margin: 0 auto;
            padding: 0 60px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 60px;
            align-items: center;
          }
          .friends-title {
            font-family: var(--font-signika), Arial, Helvetica, sans-serif;
            font-size: 60px;
            font-weight: 500;
            color: #064597;
            line-height: 1.15;
            letter-spacing: 1px;
            margin-bottom: 32px;
          }
          .friends-text {
            font-family: var(--font-signika), Arial, Helvetica, sans-serif;
            font-size: 21px;
            color: #404040;
            line-height: 1.3;
            margin-bottom: 18px;
            max-width: 520px;
          }
          .friends-bags {
            display: flex;
            justify-content: center;
            align-items: end;
            gap: 0;
            position: relative;
          }
          .friends-bags img:first-child { transform: translate(120px, -25px); z-index: 1; }
          .friends-bags img:last-child { z-index: 2; }

          .why-section {
            background: white;
            padding: 80px 0 100px;
          }
          .why-inner {
            max-width: 1420px;
            margin: 0 auto;
            padding: 0 40px;
            text-align: center;
          }
          .why-title {
            font-family: var(--font-signika), Arial, Helvetica, sans-serif;
            font-size: 30px;
            font-weight: 700;
            color: #535353;
            margin-bottom: 20px;
          }
          .why-paragraph {
            font-size: 15px;
            color: #535353;
            line-height: 1.7;
            max-width: 1420px;
            margin: 0 auto 50px;
          }
          .why-features {
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            gap: 24px;
          }
          .why-feature {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 16px;
          }
          .why-feature-label {
            font-size: 14px;
            color: #b08653;
            font-weight: 700;
            text-align: center;
            line-height: 1.3;
            white-space: pre-line;
          }

          @media (max-width: 1100px) {
            .detail-top {
              grid-template-columns: 1fr;
              padding: 40px 30px 20px;
              gap: 40px;
            }
            .detail-title { font-size: 28px; }
            .friends-inner {
              grid-template-columns: 1fr;
              padding: 0 30px;
              text-align: center;
            }
            .friends-text { margin-left: auto; margin-right: auto; }
            .friends-title { font-size: 34px; }
            .why-features {
              grid-template-columns: repeat(3, 1fr);
              row-gap: 36px;
            }
          }
          @media (max-width: 600px) {
            .detail-top { padding: 30px 16px 16px; }
            .detail-title { font-size: 22px; }
            .detail-badges { gap: 5px; flex-wrap: wrap; }
            .friends-section { padding: 50px 0; }
            .friends-title { font-size: 26px; }
            .why-section { padding: 50px 0 60px; }
            .why-features { grid-template-columns: repeat(2, 1fr); }
            .friends-bags img { width: 140px !important; height: auto !important; }
            .friends-bags img:first-child { transform: translateX(20px); }
          }
        `}</style>

        <section className="detail-top">
          <div>
            <div className="detail-image-card">
              <button
                type="button"
                aria-label={t.products.prevImage}
                className="detail-arrow detail-arrow-left"
                onClick={() =>
                  setCurrentImage(
                    (i) =>
                      (i - 1 + galleryImages.length) % galleryImages.length,
                  )
                }
              >
                <FiChevronLeft size={26} strokeWidth={3} />
              </button>
              <Image
                src={galleryImages[currentImage]}
                alt={product.title}
                width={680}
                height={680}
                sizes="(max-width: 1100px) 100vw, 680px"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
                priority
              />
              <button
                type="button"
                aria-label={t.products.nextImage}
                className="detail-arrow detail-arrow-right"
                onClick={() =>
                  setCurrentImage((i) => (i + 1) % galleryImages.length)
                }
              >
                <FiChevronRight size={26} strokeWidth={3} />
              </button>
            </div>
            <div className="detail-thumbs">
              {galleryImages.map((src, i) => (
                <div
                  key={i}
                  className={`detail-thumb${currentImage === i ? " is-active" : ""}`}
                  onClick={() => setCurrentImage(i)}
                >
                  <Image
                    src={src}
                    alt={`${product.title} ${i + 1}`}
                    width={140}
                    height={140}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h1 className="detail-title">
              {product.title.replace(/^Friends\s+/, "")} ({product.weight})
            </h1>

            <div className="detail-badges">
              <Image
                src="/images/eco-plus.png"
                alt="Eco Plus"
                width={290}
                height={90}
                style={{ width: "290px", height: "90px", objectFit: "contain" }}
              />
              <Image
                src={
                  animal === "dog"
                    ? "/images/dog-food.png"
                    : "/images/cat-food.png"
                }
                alt={`${animal === "dog" ? "Dog" : "Cat"} Food Complete & Balanced`}
                width={288}
                height={90}
                style={{ width: "288px", height: "90px", objectFit: "contain" }}
              />
            </div>

            <div className="detail-accordion">
              {ACCORDION_KEYS.map((key) => {
                const label = t.products.accordion[key];
                const open = openKey === key;
                return (
                  <div key={key} className="acc-item">
                    <button
                      type="button"
                      className="acc-header"
                      onClick={() => toggle(key)}
                      aria-expanded={open}
                    >
                      <span className="acc-title">{label}</span>
                      <span className="acc-icon">
                        {open ? <FiMinus size={20} /> : <FiPlus size={20} />}
                      </span>
                    </button>
                    {open && <div className="acc-body">{product[key]}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="friends-section">
          <div className="friends-inner">
            <div>
              <h2 className="friends-title">
                {t.products.friendshipTitle1}
                <br />
                {t.products.friendshipTitle2}
              </h2>
              <p className="friends-text">{t.home.friendshipText1}</p>
              <p className="friends-text">{t.home.friendshipText2} Friends</p>
              <p className="friends-text">{t.home.friendshipText3}</p>
            </div>
            <div className="friends-bags">
              <Image
                src="/images/kopek 15kg kuzu.png"
                alt={t.products.dogFoodAlt}
                width={260}
                height={340}
                style={{ width: "auto", height: "521px", objectFit: "contain" }}
              />
              <Image
                src="/images/kedi 15kg somon.png"
                alt={t.products.catFoodAlt}
                width={260}
                height={340}
                style={{ width: "auto", height: "521px", objectFit: "contain" }}
              />
            </div>
          </div>
        </section>

        <section className="why-section">
          <div className="why-inner">
            <h2 className="why-title">{why.title}</h2>
            <p className="why-paragraph">{why.text}</p>
            {/* "İçermez" ikonları mamalara ait; kedi kumunda gösterilmez. */}
            {product.type !== "kum" && (
              <div className="why-features">
                {FEATURE_ICONS.map((icon, i) => ({
                  icon,
                  label: t.products.freeFrom[i],
                })).map(({ icon, label }, i) => (
                  <div key={i} className="why-feature">
                    <Image
                      src={icon}
                      alt={label.replace(/\n/g, " ")}
                      width={90}
                      height={90}
                    />
                    <span className="why-feature-label">{label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
