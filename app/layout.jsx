import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
  CONTACT_EMAIL,
  LOCATION,
  SOCIAL_LINKS,
  KEYWORDS,
  ORG_ID,
  LOGO_URL,
} from "../src/lib/site-data";

export const metadata = {
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  metadataBase: new URL(SITE_URL),
  // og:image / twitter:image come from app/opengraph-image.jsx automatically.
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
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
  alternates: {
    canonical: SITE_URL,
    types: { "text/plain": `${SITE_URL}/llms.txt` },
  },
  // Browser tabs pick the 32x32 transparent icon; Google Search requires >=48px
  // (multiple of 48px) so it picks the 480x480 dark-background icon instead.
  icons: {
    icon: [
      { url: "/favicon-tab.png", sizes: "64x64", type: "image/png" },
      { url: "/favicon-google.png", sizes: "480x480", type: "image/png" },
    ],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: ["Aurevian Agency", "aurevian.agency"],
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: LOGO_URL,
    width: 512,
    height: 512,
  },
  image: LOGO_URL,
  description: SITE_DESCRIPTION,
  email: CONTACT_EMAIL,
  address: {
    "@type": "PostalAddress",
    addressCountry: LOCATION.countryCode,
  },
  areaServed: "Worldwide",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: CONTACT_EMAIL,
    availableLanguage: ["English", "Bengali"],
  },
  sameAs: SOCIAL_LINKS,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth">
      <head>
        {/* Favicons come from app/icon.png + app/apple-icon.png (the old favicon.svg was 450 KB).
            The hero video is no longer preloaded at high priority (it competed with CSS/JS/fonts);
            the home page preloads its small poster frame instead. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body className="dark" suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
