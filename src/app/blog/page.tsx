import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import type { Metadata } from "next";
import { blogPosts } from "../data/blog";
import { getDictionary } from "../i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: `${t.blog.title} | Friends`, description: t.blog.description };
}

export default async function BlogPage() {
  const { lang, t } = await getDictionary();
  return (
    <>
      <Navbar />

      <main style={{ backgroundColor: "white", minHeight: "100vh" }}>
        <style>{`
          .blogp-banner {
            width: 100%;
            height: 220px;
            margin-top: 290px;
            background-image: url('/images/ust-zemin.png');
            background-size: cover;
            background-position: center;
            display: flex;
            align-items: center;
          }
          .blogp-banner-inner {
            max-width: 1420px;
            margin: 0 auto;
            width: 100%;
            padding: 0 60px;
          }
          .blogp-banner-title {
            font-family: var(--font-signika), Arial, Helvetica, sans-serif;
            font-size: 56px;
            font-weight: 500;
            color: white;
            letter-spacing: 2px;
          }
          .blogp-grid {
            max-width: 1420px;
            margin: 0 auto;
            padding: 80px 40px 140px;
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 40px;
          }
          .blogp-card {
            display: flex;
            flex-direction: column;
            min-height: 620px;
            border-radius: 60px;
            overflow: hidden;
            text-decoration: none;
            transition: transform 0.25s ease, box-shadow 0.25s ease;
          }
          .blogp-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 14px 30px rgba(0, 74, 155, 0.25);
          }
          .blogp-card-img {
            position: relative;
            height: 300px;
            flex-shrink: 0;
            background-color: #e8f1fb;
          }
          .blogp-card-body {
            flex: 1;
            background-color: #004a9b;
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 36px;
          }
          .blogp-card-body h2 {
            font-size: 26px;
            font-weight: 700;
            color: white;
            line-height: 1.15;
          }
          .blogp-card-body p {
            margin-top: 20px;
            font-size: 18px;
            color: white;
            line-height: 1.3;
          }
          @media (max-width: 900px) {
            .blogp-banner { height: 170px; }
            .blogp-banner-title { font-size: 40px; }
            .blogp-banner-inner { padding: 0 30px; }
          }
          @media (max-width: 600px) {
            .blogp-banner { height: 130px; }
            .blogp-banner-title { font-size: 30px; }
            .blogp-grid { padding: 40px 16px 80px; gap: 24px; }
            .blogp-card { min-height: 0; border-radius: 40px; }
            .blogp-card-img { height: 220px; }
            .blogp-card-body { padding: 26px; }
            .blogp-card-body h2 { font-size: 24px; }
            .blogp-card-body p { font-size: 15px; }
          }
        `}</style>

        <section className="blogp-banner">
          <div className="blogp-banner-inner">
            <h1 className="blogp-banner-title">{t.blog.title}</h1>
          </div>
        </section>

        <div className="blogp-grid">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="blogp-card"
            >
              <div className="blogp-card-img">
                <Image
                  src={post.image}
                  alt={post[lang].title}
                  fill
                  sizes="(max-width: 700px) 100vw, 450px"
                  style={{
                    objectFit: post.imageFit ?? "cover",
                    objectPosition: "center 10%",
                    padding: post.imageFit === "contain" ? "24px" : 0,
                  }}
                />
              </div>
              <div className="blogp-card-body">
                <h2>{post[lang].title}</h2>
                <p>{post[lang].description}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
