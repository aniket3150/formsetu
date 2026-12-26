import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ArrowRight } from "lucide-react";
import { GUIDES, GUIDES_MAP } from "@/data/guides";
import { EXAM_SPECS } from "@/data/exam-presets";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG, absoluteUrl, buildBreadcrumbSchema } from "@/lib/site-config";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES_MAP.get(slug);
  if (!guide) return {};
  const url = absoluteUrl(`/guides/${guide.slug}/`);
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url,
      type: "article",
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = GUIDES_MAP.get(slug);
  if (!guide) notFound();

  const url = absoluteUrl(`/guides/${guide.slug}/`);
  const isChartGuide = guide.slug === "indian-govt-exam-photo-signature-size-chart-2026";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    dateModified: guide.updatedAt,
    datePublished: guide.updatedAt,
    author: { "@type": "Organization", name: SITE_CONFIG.name },
    publisher: { "@type": "Organization", name: SITE_CONFIG.name },
    mainEntityOfPage: url,
  };

  return (
    <>
      <JsonLd
        data={[
          articleSchema,
          buildBreadcrumbSchema([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Guides", url: absoluteUrl("/guides/") },
            { name: guide.title, url },
          ]),
        ]}
      />

      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-orange-600">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/guides/" className="hover:text-orange-600">Guides</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="truncate text-slate-900 dark:text-white">{guide.category}</span>
        </nav>

        <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <div className="flex items-center gap-3 text-xs font-bold text-orange-600 dark:text-orange-400">
            <span>{guide.category}</span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="font-mono text-slate-500">Updated {guide.updatedAt}</span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="font-mono text-slate-500">{guide.readTime}</span>
          </div>
          <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {guide.title}
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">{guide.excerpt}</p>

          <div className="mt-5">
            <Link
              href={guide.relatedToolHref}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-orange-700"
            >
              {guide.relatedToolLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </header>

        <div className="mt-8 space-y-8">
          {guide.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {sec.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                {sec.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {sec.bullets ? (
                <ul className="mt-4 space-y-2 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          {/* Embedded Master 20-Exam Specification Table for Google Featured Snippets! */}
          {isChartGuide ? (
            <section className="pt-4">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Master 2026 Indian Exam &amp; Portal Size Reference Table
              </h2>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-[#FAF9F6] text-xs font-extrabold uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                    <tr>
                      <th className="px-4 py-3">Exam / Portal</th>
                      <th className="px-4 py-3">Primary Presets</th>
                      <th className="px-4 py-3">Dimensions</th>
                      <th className="px-4 py-3">KB &amp; DPI</th>
                      <th className="px-4 py-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                    {EXAM_SPECS.map((exam) => (
                      <tr key={exam.slug}>
                        <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">
                          {exam.shortName}
                        </td>
                        <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                          {exam.presets[0].label}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs">
                          {exam.presets[0].widthPx}×{exam.presets[0].heightPx} px
                        </td>
                        <td className="px-4 py-3 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                          {exam.presets[0].minKB}–{exam.presets[0].maxKB} KB • {exam.presets[0].dpi} DPI
                        </td>
                        <td className="px-4 py-3">
                          <Link
                            href={`/exam/${exam.slug}/`}
                            className="font-bold text-orange-600 hover:underline"
                          >
                            Resize →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}
        </div>
      </article>
    </>
  );
}
