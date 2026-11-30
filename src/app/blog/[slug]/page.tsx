import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { blogPosts, type Block } from "../../data/blog";
import { getDictionary } from "../../i18n/server";

const findPost = (slug: string) => blogPosts.find((p) => p.slug === slug);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) return {};
  const { lang } = await getDictionary();
  return {
    title: `${post[lang].title} | Friends`,
    description: post[lang].description,
  };
}

function renderBlock(block: Block, i: number) {
  if ("h2" in block) return <h2 key={i}>{block.h2}</h2>;
  if ("p" in block) return <p key={i}>{block.p}</p>;
  if ("note" in block)
    return (
      <p key={i} className="blogd-note">
        {block.note}
      </p>
    );
  const items = "ul" in block ? block.ul : block.ol;
  const List = "ul" in block ? "ul" : "ol";
  return (
    <List key={i}>
      {items.map(([label, text]) => (
        <li key={label}>
          <strong>{label}:</strong> {text}
        </li>
      ))}
    </List>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  const { lang, t } = await getDictionary();
  const content = post[lang];

  return (
    <>
      <Navbar />

      <main style={{ backgroundColor: "white", minHeight: "100vh" }}>
        <style>{`
          .blogd {
            max-width: 980px;
            margin: 290px auto 0;
            padding: 0 40px 140px;
          }
          .blogd-back {
            display: inline-block;
            color: #0bbbef;
            font-size: 18px;
            font-weight: 600;
            text-decoration: none;
            margin-bottom: 24px;
          }
          .blogd-back:hover { color: #004a9b; }
          .blogd-title {
            font-family: var(--font-signika), Arial, Helvetica, sans-serif;
            font-size: 48px;
            font-weight: 700;
            color: #004a9b;
            line-height: 1.15;
          }
          .blogd-img {
            position: relative;
            height: 480px;
            margin-top: 40px;
            border-radius: 60px;
            overflow: hidden;
            background-color: #e8f1fb;
          }
          .blogd-content {
            margin-top: 50px;
            font-size: 19px;
            line-height: 1.75;
            color: #333;
          }
          .blogd-content h2 {
            font-family: var(--font-signika), Arial, Helvetica, sans-serif;
            font-size: 30px;
            font-weight: 700;
            color: #004a9b;
            line-height: 1.25;
            margin: 48px 0 16px;
          }
          .blogd-content p { margin: 0 0 18px; }
          .blogd-content ul,
          .blogd-content ol {
            margin: 0 0 22px;
            padding-left: 26px;
          }
          .blogd-content ul { list-style: disc; }
          .blogd-content ol { list-style: decimal; }
          .blogd-content li { margin-bottom: 10px; padding-left: 4px; }
          .blogd-content li::marker { color: #0bbbef; font-weight: 700; }
          .blogd-content strong { color: #004a9b; }
          .blogd-content .blogd-note {
            background: #e8f6fd;
            border-left: 5px solid #0bbbef;
            border-radius: 12px;
            padding: 16px 20px;
            font-weight: 600;
            color: #064597;
          }
          @media (max-width: 900px) {
            .blogd { padding: 0 20px 80px; }
            .blogd-title { font-size: 32px; }
            .blogd-img { height: 280px; border-radius: 36px; }
            .blogd-content { font-size: 17px; }
            .blogd-content h2 { font-size: 24px; margin-top: 36px; }
          }
        `}</style>

        <article className="blogd">
          <Link href="/blog" className="blogd-back">
            {t.blog.allPosts}
          </Link>
          <h1 className="blogd-title">{content.title}</h1>
          <div className="blogd-img">
            <Image
              src={post.image}
              alt={content.title}
              fill
              priority
              sizes="(max-width: 1000px) 100vw, 900px"
              style={{
                objectFit: post.imageFit ?? "cover",
                objectPosition: "center 20%",
                padding: post.imageFit === "contain" ? "32px" : 0,
              }}
            />
          </div>
          <div className="blogd-content">{content.blocks.map(renderBlock)}</div>
        </article>
      </main>

      <Footer />
    </>
  );
}
