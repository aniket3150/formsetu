import type { MetadataRoute } from "next";
import { EXAM_SPECS } from "@/data/exam-presets";
import { GUIDES } from "@/data/guides";
import { SITE_CONFIG } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/tools/image-resizer/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/tools/signature-cleaner/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/tools/name-date-photo/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/tools/pdf-tools/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/tools/age-calculator/`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/tools/salary-calculator/`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/tools/cgpa-calculator/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/guides/`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/about/`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/privacy-policy/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/contact/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const examRoutes: MetadataRoute.Sitemap = EXAM_SPECS.map((exam) => ({
    url: `${base}/exam/${exam.slug}/`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: exam.popular ? 0.95 : 0.85,
  }));

  const guideRoutes: MetadataRoute.Sitemap = GUIDES.map((g) => ({
    url: `${base}/guides/${g.slug}/`,
    lastModified: new Date(g.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...examRoutes, ...guideRoutes];
}
