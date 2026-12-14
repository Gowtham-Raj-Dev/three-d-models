import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { FirebaseAnalytics } from "@/components/firebase-analytics";
import { SiteChrome } from "@/components/site-chrome";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import RouteScrollReset from "@/components/RouteScrollReset";
import { AdsNote } from "@/components/ads-note";
import { ADSENSE_CLIENT } from "@/lib/adsense";
import { models } from "@/lib/catalog";
import { DEFAULT_IMAGE } from "@/lib/seo";
import { SITE } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${models.length} Free Rigged 3D Characters (GLB)`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: SITE.keywords,
  category: "technology",
  authors: [{ name: SITE.author, url: SITE.authorUrl }],
  creator: SITE.author,
  publisher: SITE.brand,
  formatDetection: { telephone: false, email: false, address: false },
  appleWebApp: { title: SITE.shortName, statusBarStyle: "black-translucent" },
  // Share card for a route that sets none of its own (today only the 404 page): pageMetadata() replaces both on
  // every page. No canonical here on purpose — a page that forgot its own would inherit it and point at the wrong URL.
  openGraph: { type: "website", siteName: SITE.brand, locale: SITE.locale, images: [DEFAULT_IMAGE] },
  twitter: { card: "summary_large_image", images: [DEFAULT_IMAGE.url] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  // <meta name="google-adsense-account">: how AdSense checks that the site belongs to the publisher.
  ...(ADSENSE_CLIENT ? { other: { "google-adsense-account": ADSENSE_CLIENT } } : {}),
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

// Site-wide Person / WebSite / Organization JSON-LD lives in src/lib/site-json-ld.ts (home + about pages only).

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="sitemap" type="application/xml" title="Sitemap" href="https://models.codelove.in/sitemap.xml" />
        {/* The AdSense loader, on every page once a publisher ID is set. The site has no ad units, so ads show only where Auto ads is switched on in the AdSense account. */}
        {ADSENSE_CLIENT ? (
          <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`} crossOrigin="anonymous" />
        ) : null}
        {/* CodeLove Analytics (admin.codelove.in) */}
        <script defer src="https://admin.codelove.in/t.js" />
        {/* AdMaven Floater (account 907803, zone 1738977 = models only) placed in <head>. */}
        <script
          async
          data-cfasync="false"
          src="//d7oc8z3lu6svo.cloudfront.net/?lzcod=1738977"
        />
      </head>
      <body className="flex min-h-full flex-col">
        <FirebaseAnalytics />
        {/* AdMaven Pop (account 907803, zone 1738976 = models only; Floater 1738977 is in <head>), on every page.
            lazyOnload: loads after the page and its resources have loaded, so the 3D viewer starts first.
            Never add AdMaven to codelove.in (AdSense review). */}
        <Script
          id="admaven-pop"
          strategy="lazyOnload"
          data-cfasync="false"
          src="https://dcbbwymp1bhlf.cloudfront.net/?wbbcd=1738976"
        />
        <RouteScrollReset />
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-fg px-4 py-2 text-sm text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteChrome>
          <SiteHeader />
        </SiteChrome>
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteChrome>
          <SiteFooter />
        </SiteChrome>
        <AdsNote />
      </body>
    </html>
  );
}
