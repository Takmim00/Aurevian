import { getAllProjectSlugs, getProjectBySlug } from "../../../src/lib/projects-data";
import Details from "../../../src/sections/Details";
import ClientShell from "../../ClientShell";
import { notFound } from "next/navigation";
import {
  SITE_URL,
  SITE_NAME,
  ORG_ID,
  cleanTitle,
  projectUrl,
} from "../../../src/lib/site-data";

export function generateStaticParams() {
  return getAllProjectSlugs().map((id) => ({ slug: id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  const name = cleanTitle(project.title);
  // Layout template appends " | Aurevian".
  const title = `${name} — ${project.badge} Case Study`;
  const url = projectUrl(project);

  return {
    title,
    description: project.tagline,
    keywords: [name, ...(project.tags || []), project.typeProject, SITE_NAME, "case study"],
    openGraph: {
      title: `${name} — ${project.badge} | ${SITE_NAME}`,
      description: project.tagline,
      url,
      images: [{ url: project.image1, width: 1200, height: 900, alt: `${name} by ${SITE_NAME}` }],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${name} — ${project.badge} | ${SITE_NAME}`,
      description: project.tagline,
      images: [project.image1],
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function ProjectDetailsPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const name = cleanTitle(project.title);
  const url = projectUrl(project);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name,
        headline: `${name} — ${project.badge}`,
        description: project.tagline,
        abstract: project.overviewParagraphs?.[0],
        image: [project.image1, project.image2].filter(Boolean),
        url,
        keywords: project.tags?.join(", "),
        genre: project.typeProject,
        dateCreated: project.typeYear || project.year,
        creator: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        ...(project.liveLink ? { sameAs: project.liveLink } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/#projects` },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
    ],
  };

  return (
    <ClientShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Details project={project} />
    </ClientShell>
  );
}
