import projects from "./projects-data";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  CONTACT_EMAIL,
  LOCATION,
  SOCIAL_LINKS,
  SERVICES,
  faqs,
  cleanTitle,
  projectUrl,
} from "./site-data";

const join = (lines) => lines.filter((l) => l !== null && l !== undefined).join("\n");

function header() {
  return [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `${SITE_NAME} (${SITE_URL}) is a digital product studio based in ${LOCATION.country}, working with clients ${LOCATION.serviceArea.toLowerCase()}. We handle strategy, UI/UX design, full-stack engineering, AI integration and launch support end to end.`,
    "",
    `- Website: ${SITE_URL}`,
    `- Contact: ${CONTACT_EMAIL}`,
    `- Location: ${LOCATION.country} · ${LOCATION.serviceArea}`,
    ...SOCIAL_LINKS.map((url) => `- Social: ${url}`),
    "",
  ];
}

/** Concise llms.txt (https://llmstxt.org) — links + one-line summaries. */
export function buildLlmsTxt() {
  return join([
    ...header(),
    "## Services",
    "",
    ...SERVICES.map((s) => `- ${s.title}: ${s.description}`),
    "",
    "## Portfolio",
    "",
    ...projects.map(
      (p) => `- [${cleanTitle(p.title)}](${projectUrl(p)}): ${p.badge} — ${p.tagline}`
    ),
    "",
    "## Key pages",
    "",
    `- [Home](${SITE_URL}/): Overview of Aurevian, services, process, portfolio and FAQ`,
    `- [Services](${SITE_URL}/#services): What we build`,
    `- [Projects](${SITE_URL}/#projects): Selected client and product work`,
    `- [FAQ](${SITE_URL}/#faq): How we work`,
    `- [Contact](${SITE_URL}/#contact): Start a project`,
    "",
    "## Optional",
    "",
    `- [Full details](${SITE_URL}/llms-full.txt): Complete case studies and FAQ in plain text`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    "",
  ]);
}

/** Expanded llms-full.txt — full case-study content for AI ingestion. */
export function buildLlmsFullTxt() {
  const projectSections = projects.flatMap((p) => {
    const title = cleanTitle(p.title);
    return [
      `### ${title}`,
      "",
      `- URL: ${projectUrl(p)}`,
      p.liveLink ? `- Live site: ${p.liveLink}` : null,
      `- Category: ${p.badge}`,
      `- Project type: ${p.typeProject}`,
      `- Service: ${p.typeService}`,
      `- Year: ${p.typeYear || p.year}`,
      p.tags?.length ? `- Tags: ${p.tags.join(", ")}` : null,
      p.points?.length ? `- Highlights: ${p.points.join(", ")}` : null,
      "",
      p.tagline,
      "",
      ...(p.overviewParagraphs || []).flatMap((t) => [t, ""]),
      p.identityTitle ? `#### ${p.identityTitle}` : null,
      p.identityTitle ? "" : null,
      p.identityParagraphs ? p.identityParagraphs : null,
      p.identityParagraphs ? "" : null,
      p.identityFeatures?.length ? `Key features: ${p.identityFeatures.join(", ")}.` : null,
      p.identityFeatures?.length ? "" : null,
      p.contentBlock3Title ? `#### ${p.contentBlock3Title}` : null,
      p.contentBlock3Title ? "" : null,
      ...(p.contentBlock3Paragraphs || []).flatMap((t) => [t, ""]),
    ];
  });

  return join([
    ...header(),
    "## Services",
    "",
    ...SERVICES.flatMap((s) => [`### ${s.title}`, "", s.description, ""]),
    "## Portfolio / Case studies",
    "",
    ...projectSections,
    "## Frequently asked questions",
    "",
    ...faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
    "## Contact",
    "",
    `Email ${CONTACT_EMAIL} or use the contact form at ${SITE_URL}/#contact to start a project.`,
    "",
  ]);
}
