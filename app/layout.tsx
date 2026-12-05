import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "@/components/ui/toast";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/seo";

const vazir = localFont({
  src: [
    {
      path: "../public/fonts/Vazirmatn-RD-FD-NL-Medium.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Vazirmatn-RD-FD-NL-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "محصولات کمک‌آموزشی",
    "فلش‌کارت آموزشی",
    "ابزار کمک‌درسی",
    "بازی‌های آموزشی",
    "محصولات آموزشی دبستان",
    "آموزش پایه اول تا چهارم",
    "یاراولی‌ها",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: SITE_NAME,
    images: [SITE_OG_IMAGE],
  },
  twitter: {
    card: "summary",
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "OnlineStore",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: "Yaravaliha",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/logo.png`,
      description: SITE_DESCRIPTION,
      telephone: "+989913691898",
      address: {
        "@type": "PostalAddress",
        addressCountry: "IR",
        addressRegion: "یزد",
        addressLocality: "یزد",
        streetAddress: "بلوار شهید نواب صفوی، کوچه قدس",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+989913691898",
        contactType: "customer service",
        areaServed: "IR",
        availableLanguage: "fa",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: "Yaravaliha",
      inLanguage: "fa-IR",
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/products?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" className={`h-full antialiased`} dir="rtl">
      <body className={`${vazir.className} min-h-full flex flex-col relative`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <Toaster timeout={5000} limit={3}>
          <div className="flex-1">{children}</div>
        </Toaster>
      </body>
    </html>
  );
}
