// Single source of truth for SEO / AI-visibility data (metadata, JSON-LD, llms.txt).
// No UI depends on this file except FAQ.jsx (which reads `faqs`).

export const SITE_URL = "https://aurevian.agency";
export const SITE_NAME = "Aurevian";
export const SITE_TITLE = "Aurevian — AI & Software Development Agency";
export const SITE_DESCRIPTION =
  "Aurevian is an AI and software development agency that designs and builds SaaS platforms, AI-powered products, websites, and brand identities for startups and growing businesses worldwide.";
export const SITE_SHORT_DESCRIPTION =
  "Aurevian builds software and AI solutions that solve real business problems, turning ideas into practical, scalable digital products.";

export const CONTACT_EMAIL = "hello@aurevian.agency";
export const LOCATION = {
  country: "Bangladesh",
  countryCode: "BD",
  serviceArea: "Worldwide (remote)",
};

export const SOCIAL_LINKS = [
  "https://www.facebook.com/aurevian.agency",
  "https://www.instagram.com/aurevian_00/",
  "https://www.linkedin.com/company/aurevian-agency",
];

export const KEYWORDS = [
  "Aurevian",
  "Aurevian agency",
  "AI development agency",
  "software development agency",
  "SaaS development",
  "AI automation",
  "web development agency",
  "UI/UX design agency",
  "brand identity design",
  "digital marketing",
  "full-stack development",
  "MVP development",
  "software agency Bangladesh",
];

export const SERVICES = [
  {
    title: "Brand Identity",
    description:
      "Create visual identities that align with your voice and make lasting impressions.",
  },
  {
    title: "UI/UX Design",
    description:
      "Focus on user-first interfaces that are both beautiful, intuitive, and purposeful.",
  },
  {
    title: "Web Development",
    description:
      "Develop high-performance websites and apps built to grow with you.",
  },
  {
    title: "Digital Marketing",
    description:
      "Craft data-driven campaigns that attract, engage, and convert — across channels.",
  },
  {
    title: "AI Automation",
    description:
      "Build smart automation systems that save time and improve business workflows.",
  },
  {
    title: "SaaS Development",
    description:
      "Create scalable SaaS platforms with clean UX, strong architecture, and speed.",
  },
];

export const faqs = [
  {
    question: "What kind of projects does Aurevian work on?",
    answer:
      "We design and build modern websites, SaaS platforms, AI-powered products, mobile experiences, and high-converting digital interfaces for startups and growing brands.",
  },
  {
    question: "Do you handle both design and development?",
    answer:
      "Yes. We can take care of strategy, UI/UX design, frontend development, backend integration, and launch support so the whole experience feels consistent from idea to delivery.",
  },
  {
    question: "Can you redesign an existing product or website?",
    answer:
      "Absolutely. We regularly improve outdated interfaces, clarify product structure, modernize visuals, and rebuild experiences for better performance, trust, and conversions.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "That depends on scope, but smaller websites can move fast while larger product engagements usually run in phases. Once the scope is clear, we define a practical timeline and milestones.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. We can continue with optimization, fixes, feature enhancements, performance improvements, and ongoing technical support after the initial launches.",
  },
];

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOGO_URL = `${SITE_URL}/logo.png`;

/** "PureMotion." -> "PureMotion" (titles carry a stylistic trailing dot in the UI). */
export function cleanTitle(title = "") {
  return title.replace(/\.\s*$/, "").trim();
}

export function projectUrl(project) {
  return `${SITE_URL}/projects/${project.id}`;
}
