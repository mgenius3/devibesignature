import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk, Pinyon_Script } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header, HeaderBar } from "@/components/layout/Header";
import { PageDoors } from "@/components/motion/PageDoors";
import { SignatureLight } from "@/components/motion/SignatureLight";
import { site } from "@/content/site";
import "./globals.css";

// "subsets" only picks what is preloaded. The latin-ext file, which holds the naira sign, loads when a price is shown.
// The optical size axis sets how thin the thin strokes are. See globals.css.
const bodoni = Bodoni_Moda({ variable: "--font-bodoni", axes: ["opsz"], subsets: ["latin"] });
const pinyon = Pinyon_Script({ variable: "--font-pinyon", weight: "400", subsets: ["latin"] });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "De Vibe Signature | Hotel, Restaurant & Lounge in Gbagada, Lagos",
    template: "%s | De Vibe Signature",
  },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en_NG" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0d0e10", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" data-scroll-behavior="smooth" className={`${bodoni.variable} ${pinyon.variable} ${hanken.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <SignatureLight />
        <a
          href="#main"
          className="btn btn-red btn-sm fixed top-3 left-3 z-[100] -translate-y-24 focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <Suspense fallback={<HeaderBar />}>
          <Header />
        </Suspense>
        <main id="main" className="relative flex-1 overflow-x-clip">
          {children}
        </main>
        <Footer />
        <Suspense fallback={null}>
          <PageDoors />
        </Suspense>
        <div aria-hidden className="grain" />
      </body>
    </html>
  );
}
