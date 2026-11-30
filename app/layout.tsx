import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import ScrollReveal from "@/components/ScrollReveal";
import Constellation from "@/components/Constellation";
import { JsonLd } from "@/components/ui";
import { organizationLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Dental Marketing Agency | SEO, Google Ads & Websites for Dentists`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Dental Marketing Agency`,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#EBEBED",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <JsonLd data={organizationLd()} />
        <Header />
        {/* The site sits on a rounded "sheet" inside a soft grey frame */}
        <div className="relative m-2 overflow-clip rounded-[24px] bg-pearl sm:m-3 sm:rounded-[32px]">
          <Constellation fixed density={0.00004} opacity={0.8} />
          <div className="relative">
            <main id="main">{children}</main>
            <Footer />
          </div>
        </div>
        <ChatWidget />
        <ScrollReveal />
      </body>
    </html>
  );
}
