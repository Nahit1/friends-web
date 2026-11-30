"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useLang } from "../i18n/LanguageProvider";
import ProductSearch from "./ProductSearch";
import { FiArrowRight } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";

const COMPANY = {
  legalName:
    "Doğashop Petshop Medikal İlaç ve Yem İthalat İhracat Tic. Ltd. Şti.",
  phone: "+90 (544) 582 25 37",
  phoneHref: "tel:+905445822537",
  email: "info@friendspetproducts.com",
  address: ["Atakent Mah. 3126 Sk. No: 11 B", "Atakum / SAMSUN"],
  approvalDate: "08.12.2025",
  approvalNo: "YK-TR-5501144",
  instagram: "https://www.instagram.com/friendspetproduction/",
};


export default function Footer() {
  const [activeLink, setActiveLink] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useLang();
  const navLinks = [
    { href: "#anasayfa", label: t.nav.home },
    { href: "/kedi", label: t.nav.cat },
    { href: "/kopek", label: t.nav.dog },
    { href: "#blog", label: t.nav.blog },
    { href: "#iletisim", label: t.nav.contact },
  ];

  return (
    <footer
      id="iletisim"
      className="footer-wrapper"
      style={{
        backgroundColor: "#004a9b",
        width: "100%",
        minHeight: "540px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <style>{`
        .footer-link {
          transition: color 0.3s ease;
        }
        .footer-link:hover {
          color: #0bbbef !important;
        }
        .footer-contact {
          display: grid;
          grid-template-columns: auto 1fr;
          column-gap: 24px;
          row-gap: 8px;
          font-size: 22px;
          font-weight: 500;
          line-height: 1.35;
        }
        .footer-contact dt { color: #0bbbef; }
        .footer-contact dd { color: white; margin: 0; }
        .footer-contact a { color: inherit; text-decoration: none; transition: color 0.3s ease; }
        .footer-contact a:hover { color: #0bbbef; }
        .footer-legal { font-size: 14px; color: rgba(255, 255, 255, 0.7); margin-top: 6px; }
        .footer-social { color: white; display: flex; align-items: center; transition: color 0.3s ease; }
        .footer-social:hover { color: #0bbbef; }
        .footer-dot {
          transition: opacity 0.3s ease, transform 0.3s ease;
        }
        @media (max-width: 1300px) {
          .footer-upper {
            padding-left: 40px !important;
          }
          .footer-logo-section {
            padding-left: 40px !important;
          }
          .footer-menu {
            margin-left: 60px !important;
          }
          .footer-input-section {
            width: 320px !important;
          }
          .footer-input-section input {
            height: 55px !important;
            font-size: 20px !important;
          }
          .footer-contact {
            font-size: 19px !important;
          }
        }
        @media (max-width: 1100px) {
          .footer-wrapper {
            height: auto !important;
          }
          .footer-upper {
            flex-direction: column !important;
            align-items: center !important;
            padding-top: 50px !important;
            gap: 40px !important;
          }
          .footer-logo-section {
            padding-left: 0 !important;
            align-items: center !important;
            text-align: center !important;
          }
          .footer-menu {
            display: none !important;
          }
          .footer-contact {
            text-align: left;
            justify-content: center;
          }
          .footer-input-section {
            margin-left: 0 !important;
            align-self: center !important;
            margin-bottom: 20px !important;
            width: 100% !important;
            max-width: 400px !important;
          }
          .footer-input-section p {
            text-align: center !important;
            margin-left: 0 !important;
            margin-bottom: 10px !important;
          }
          .footer-bottom {
            padding: 0 40px !important;
          }
          .footer-bottom p {
            font-size: 14px !important;
          }
        }
        @media (max-width: 600px) {
          .footer-logo-section img {
            width: 150px !important;
            height: 107px !important;
          }
          .footer-contact {
            font-size: 16px !important;
            column-gap: 14px !important;
          }
          .footer-input-section {
            max-width: 300px !important;
          }
          .footer-input-section input {
            height: 50px !important;
            font-size: 18px !important;
          }
          .footer-input-section p {
            font-size: 19px !important;
          }
          .footer-bottom {
            flex-direction: column !important;
            gap: 15px !important;
            text-align: center !important;
            padding: 24px 20px !important;
          }
        }
      `}</style>

      {/* Üst bölüm */}
      <div style={{ flex: 1 }}>
        <div
          className="footer-upper"
          style={{
            maxWidth: "1420px",
            margin: "0 auto",
            padding: "0 40px",
            paddingTop: "85px",
            display: "flex",
          }}
        >
          {/* Sol - Logo + İletişim */}
          <div className="footer-logo-section" style={{ paddingLeft: "120px" }}>
            <Image
              src="/images/friends-logo.png"
              alt="Friends Pet Production"
              width={200}
              height={143}
              style={{ width: "200px", height: "143px", objectFit: "contain" }}
            />
            <dl className="footer-contact" style={{ marginTop: "40px" }}>
              <dt>{t.footer.phone}</dt>
              <dd>
                <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
              </dd>
              <dt>{t.footer.email}</dt>
              <dd>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </dd>
              <dt>{t.footer.address}</dt>
              <dd>
                {COMPANY.address[0]}
                <br />
                {COMPANY.address[1]}
              </dd>
            </dl>
          </div>

          {/* Sağ - Menü linkleri */}
          <div
            className="footer-menu"
            style={{
              marginLeft: "100px",
              marginTop: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="footer-link"
                style={{
                  fontSize: "22px",
                  fontWeight: 400,
                  color: activeLink === link.href ? "#0bbbef" : "white",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveLink(link.href);
                  // Sayfa bağlantısı (/kedi, /kopek) ya da ana sayfa dışındaysak
                  // ana sayfadaki bölüme git.
                  if (!link.href.startsWith("#")) {
                    router.push(link.href);
                    return;
                  }
                  if (pathname !== "/") {
                    router.push(link.href === "#anasayfa" ? "/" : "/" + link.href);
                    return;
                  }
                  const el = document.querySelector(link.href);
                  if (el)
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                <span
                  className="footer-dot"
                  style={{
                    display: "inline-block",
                    width: "8px",
                    height: "8px",
                    backgroundColor: "#0bbbef",
                    borderRadius: "50%",
                    opacity: activeLink === link.href ? 1 : 0,
                    transform:
                      activeLink === link.href ? "scale(1)" : "scale(0)",
                  }}
                />
                {link.label}
              </a>
            ))}
          </div>

          {/* Sağ - Ürün Ara Input */}
          <div
            className="footer-input-section"
            style={{
              marginLeft: "auto",
              width: "425px",
              alignSelf: "flex-end",
              marginBottom: "40px",
            }}
          >
            <p
              style={{
                fontSize: "23px",
                color: "white",
                marginBottom: "25px",
                marginLeft: "20px",
              }}
            >
              {t.footer.newsletter}
            </p>
            <div
              style={{
                position: "relative",
                width: "100%",
              }}
            >
              <ProductSearch
                dropdown="up"
                inputStyle={{
                  fontFamily: "Arial, Helvetica, sans-serif",
                  width: "100%",
                  height: "65px",
                  paddingLeft: "20px",
                  paddingRight: "44px",
                  borderRadius: "9999px",
                  border: "1px solid rgba(255,255,255,0.3)",
                  backgroundColor: "transparent",
                  fontSize: "24px",
                  color: "white",
                  outline: "none",
                }}
                buttonStyle={{
                  position: "absolute",
                  right: "3px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "50px",
                  height: "50px",
                  backgroundColor: "#0bbbef",
                  borderRadius: "9999px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "none",
                  cursor: "pointer",
                  marginRight: "3px",
                }}
                buttonIcon={<FiArrowRight size={25} color="white" strokeWidth={3} />}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Çizgi */}
      <div
        style={{
          width: "100%",
          height: "2px",
          backgroundColor: "rgba(11, 187, 239, 0.5)",
        }}
      />

      {/* Alt bölüm - 130px */}
      <div style={{ minHeight: "130px", flexShrink: 0, display: "flex" }}>
        <div
          className="footer-bottom"
          style={{
            maxWidth: "1420px",
            margin: "0 auto",
            padding: "24px 100px 24px 160px",
            width: "100%",
            gap: "30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <p style={{ fontSize: "18px", color: "white", fontWeight: 400 }}>
              {t.footer.rights}
            </p>
            <p className="footer-legal">
              {COMPANY.legalName}
              <br />
              {t.footer.approvalDate}: {COMPANY.approvalDate} | {t.footer.approvalNo}:{" "}
              {COMPANY.approvalNo}
            </p>
          </div>
          <a
            href={COMPANY.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="footer-social"
          >
            <FaInstagram size={26} />
          </a>
        </div>
      </div>
    </footer>
  );
}
