export const SITE_CONFIG = {
  name: "FormSetu",
  tagline: "Free Indian Exam Photo, Signature, PDF & Form Tools",
  description:
    "100% free, private, on-device photo & signature resizer with exact KB & DPI (200/300/600 DPI) for SSC, UPSC, NEET, JEE, PAN Card (UTIITSL/NSDL), IBPS, RRB & Passport forms. Plus PDF compressor, age eligibility & salary calculators.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://formsetu.com").replace(/\/$/, ""),
  adsenseId: process.env.NEXT_PUBLIC_ADSENSE_ID || "",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  email: "support@formsetu.com",
  locale: "en_IN",
  twitterHandle: "@formsetu",
  year: 2026,
} as const;

export function absoluteUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_CONFIG.url}${clean}`;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    logo: absoluteUrl("/icon.svg"),
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_CONFIG.url}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildWebAppSchema(opts: {
  name: string;
  description: string;
  url: string;
  category?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: opts.name,
    description: opts.description,
    url: opts.url,
    applicationCategory: opts.category || "UtilitiesApplication",
    operatingSystem: "Any (Web Browser — Android, iOS, Windows, macOS)",
    browserRequirements: "Requires JavaScript & HTML5 Canvas",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    featureList: [
      "100% Client-Side Browser Processing — Zero Server Upload",
      "Exact Min-Max KB Compression",
      "Real 200 / 300 / 600 DPI JFIF Metadata Patching",
      "One-Click Signature White Background Cleaner",
      "Name & Date of Photo (DOP) Strip Generator",
    ],
  };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildHowToSchema(opts: {
  name: string;
  description: string;
  steps: Array<{ name: string; text: string }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: opts.name,
    description: opts.description,
    totalTime: "PT1M",
    tool: [
      {
        "@type": "HowToTool",
        name: "FormSetu Free Online Browser Tool",
      },
    ],
    step: opts.steps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
