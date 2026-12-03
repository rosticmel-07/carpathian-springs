import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Prata, Geologica } from 'next/font/google';
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { I18nProvider } from "@/i18n/client";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import { SITE } from "@/data/site";
import "../globals.css";
import "../site.css";

const prata = Prata({ subsets: ["latin", "cyrillic"], weight: "400", variable: "--f-prata", display: "swap" });
const geologica = Geologica({ subsets: ["latin", "cyrillic"], weight: ["300", "400", "500"], variable: "--f-geo", display: "swap" });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    title: t.meta.title,
    description: t.meta.description,
    robots: { index: false, follow: false }, // демо не індексуємо — завжди
  };
}

export const viewport: Viewport = { themeColor: SITE.themeColor };

// Лоадер показуємо лише раз за сесію: скрипт до першого кадру ховає його, якщо вже бачили.
const boot = `try{if(sessionStorage.getItem('kd-pro-loader')||matchMedia('(prefers-reduced-motion: reduce)').matches||location.search.indexOf('shot')>-1)document.documentElement.dataset.noloader='1'}catch(e){}`;

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang="uk" className={`${prata.variable} ${geologica.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <I18nProvider locale={locale}>
          <Loader />
          <SmoothScroll />
          <Header />
          <main>{children}</main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
