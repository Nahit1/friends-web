"use client";

import { useEffect } from "react";

export default function HeroBanner() {
  useEffect(() => {
    const prev = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    // Başka bir sayfadan "/#iletisim" gibi bir bölüme gelindiyse oraya git,
    // yoksa sayfanın en üstüne dön.
    const target = window.location.hash
      ? document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
      : null;
    const scroll = () =>
      target ? target.scrollIntoView({ block: "start" }) : window.scrollTo(0, 0);
    scroll();
    requestAnimationFrame(() => {
      scroll();
      document.documentElement.style.scrollBehavior = prev;
    });
  }, []);

  return (
    <section id="anasayfa" className="hero-section" style={{ position: "relative", width: "100%", aspectRatio: "1920 / 1000", overflow: "hidden" }}>
      <style>{`
        .hero-section { margin-top: 190px; }
        @media (max-width: 1600px) { .hero-section { margin-top: 150px !important; } }
        @media (max-width: 1400px) { .hero-section { margin-top: 130px !important; } }
        @media (max-width: 1125px) { .hero-section { margin-top: 110px !important; } }
      `}</style>
      {/* Video - genişlik sayfaya göre, yükseklik oranı korur (1920x1000) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      >
        <source src="/videos/hero-video.mp4" type="video/mp4" />
      </video>
    </section>
  );
}
