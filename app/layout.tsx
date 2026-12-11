import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import rawData from "@/data/templates.json";
import type { LinkItem, VoyaraTemplateData } from "@/types/templates.types";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import "./globals.css";

// Cormorant Garamond sets the titles (semibold, the highlighted words in medium italics); Manrope sets every other text.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  fallback: ["Georgia", "serif"],
  variable: "--font-cormorant",
});
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], fallback: ["Arial", "sans-serif"], variable: "--font-manrope" });

const templateData: VoyaraTemplateData = rawData;
const sectionData = templateData.categories.TravelTourism.sections;
const commonData = templateData.common;
const headerData = sectionData.Header?.variants?.TravelHeader1;
// Every page the header links to, the footer's extra pages and the services (each to the page its card opens), so the
// footer's lists can pick theirs by id
const serviceLinks: LinkItem[] = (sectionData.Services?.variants?.TravelServices1?.items ?? []).map(({ id, title, url }) => ({ id, label: title, url }));
const footerLinks: LinkItem[] = [...(headerData?.navLinks ?? []), ...commonData.Footer.extraLinks, ...serviceLinks];

const fontVariables = {
  "--font-primary": commonData.theme.fonts.primary,
  "--font-display": commonData.theme.fonts.display,
} as CSSProperties;

export const metadata: Metadata = {
  title: {
    default: commonData.metadata.title,
    template: `%s | ${commonData.metadata.siteName}`,
  },
  description: commonData.metadata.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={commonData.metadata.lang}
      style={fontVariables}
      data-scroll-behavior="smooth"
      // Root font size: 16px, and from 1024px up it follows a 1920px canvas (1rem = 1/124 of the screen, at most 15.5px),
      // so 1920px, 1440px and 1024px screens show exactly the same layout, only scaled.
      // Every size on the page is in rem, so it all scales together.
      className={`${cormorant.variable} ${manrope.variable} h-full text-[16px] lg:text-[length:min(15.5px,calc(100vw/124))] scroll-smooth antialiased [&_:where(a[href],button:not(:disabled),select,summary,label[for],[role=button])]:cursor-pointer motion-reduce:scroll-auto motion-reduce:[&_*]:!duration-[0.01ms] motion-reduce:[&_*]:![animation-play-state:paused]`}
    >
      <body className="min-h-full bg-[var(--color-bg-main)] font-sans text-[var(--color-text)] selection:bg-[var(--color-brand)] selection:text-[var(--color-white)]">
        {/*
          The whole site sits in one frame as wide as the screen, so every background (header, sections, footer) fills it
          even on wide screens or when the browser is zoomed out; the content inside stays at most 1920px wide and centred
          (the container class and the header). The frame is also the box absolutely placed elements are measured from,
          so none of them can widen the page.
          --section-gap is the space above and below every section: 48px on every screen, phones to wide desktops.
        */}
        <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-[var(--color-bg-main)] [--section-gap:48px]">
          <Header data={headerData} company={commonData.company} />
          <ScrollToTop>
            {children}
            <ScrollReveal />
          </ScrollToTop>
          <Footer data={commonData.Footer} company={commonData.company} links={footerLinks} />
        </div>
      </body>
    </html>
  );
}
