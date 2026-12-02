import type { Metadata } from "next";
import { Cinzel, Signika } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { getDictionary } from "./i18n/server";

const signika = Signika({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-signika",
  display: "swap",
});

// Detay sayfasındaki "Gerçek Dostluk, Gerçek Bakım!" başlığı için (tasarımdaki tırnaklı font).
const cinzel = Cinzel({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return {
    title: "Friends Pet Production | Your Friend's Best Friend",
    description: t.meta.description,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { lang } = await getDictionary();
  return (
    <html lang={lang} className={`${signika.variable} ${cinzel.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="antialiased">
        <LanguageProvider initialLang={lang}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
