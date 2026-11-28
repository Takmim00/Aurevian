import Home from "../src/sections/Home";
import ClientShell from "./ClientShell";
import { preload } from "react-dom";
import projects from "../src/lib/projects-data";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
  CONTACT_EMAIL,
  LOCATION,
  SERVICES,
  ORG_ID,
  WEBSITE_ID,
  LOGO_URL,
  cleanTitle,
  projectUrl,
} from "../src/lib/site-data";

export const metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: `${SITE_NAME} — AI & Software Development Agency`,
      url: SITE_URL,
      image: LOGO_URL,
      logo: LOGO_URL,
      description: SITE_DESCRIPTION,
      email: CONTACT_EMAIL,
      address: {
        "@type": "PostalAddress",
        addressCountry: LOCATION.countryCode,
      },
      areaServed: "Worldwide",
      parentOrganization: { "@id": ORG_ID },
      knowsAbout: [
        "Artificial Intelligence",
        "SaaS Development",
        "Web Development",
        "UI/UX Design",
        "Brand Identity",
        "AI Automation",
        "Digital Marketing",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Aurevian Services",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.description,
            provider: { "@id": ORG_ID },
          },
        })),
      },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#portfolio`,
      name: "Aurevian Portfolio",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: projectUrl(p),
        name: cleanTitle(p.title),
      })),
    },
    // FAQPage schema is intentionally omitted: the FAQ section is currently hidden in
    // src/sections/Home.jsx, and Google requires FAQ markup to match visible content.
    // Re-enable <FAQ /> there, then add the FAQPage node back here.
  ],
};

export default function HomePage() {
  // Hero video poster paints immediately while the video streams in.
  preload("/heroBG-poster.webp", { as: "image", fetchPriority: "high" });

  return (
    <ClientShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Home />
    </ClientShell>
  );
}
