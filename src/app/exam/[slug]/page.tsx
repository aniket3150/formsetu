import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ArrowRight,
  FileText,
  Calculator,
} from "lucide-react";
import { EXAM_SPECS, getExamBySlug } from "@/data/exam-presets";
import { ExamPhotoStudio } from "@/components/ExamPhotoStudio";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildHowToSchema,
  buildWebAppSchema,
} from "@/lib/site-config";

export function generateStaticParams() {
  return EXAM_SPECS.map((exam) => ({ slug: exam.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exam = getExamBySlug(slug);
  if (!exam) return {};

  const url = absoluteUrl(`/exam/${exam.slug}/`);
  return {
    title: exam.metaTitle,
    description: exam.metaDescription,
    keywords: exam.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: exam.metaTitle,
      description: exam.metaDescription,
      url,
      type: "website",
    },
  };
}

export default async function ExamPresetPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exam = getExamBySlug(slug);
  if (!exam) notFound();

  const pageUrl = absoluteUrl(`/exam/${exam.slug}/`);
  const relatedExams = exam.relatedSlugs
    .map((s) => getExamBySlug(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const howToSteps = [
    {
      name: `Choose your ${exam.shortName} document slot`,
      text: `Select the required tab above (${exam.presets.map((p) => p.label).join(" or ")}). Official pixel dimensions, KB limits, and DPI are automatically loaded.`,
    },
    {
      name: "Upload your photo or signature from phone or PC",
      text: "Click 'Select Image from Device', drag & drop, or press Ctrl+V. Your file stays 100% private inside your browser.",
    },
    {
      name: "Adjust crop, white paper cleanup, or Name & Date strip",
      text: "Drag to center your face inside the 80% guide or enable the 1-click Pure White Paper Cleaner for crisp black-ink signatures.",
    },
    {
      name: "Verify green Portal-Ready badges & download",
      text: "Check that Output Size (KB), Pixel Dimensions, and JFIF DPI show green checkmarks, then click Download to get a portal-safe JPEG file.",
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          buildWebAppSchema({
            name: exam.fullName,
            description: exam.metaDescription,
            url: pageUrl,
          }),
          buildBreadcrumbSchema([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Exam Presets", url: absoluteUrl("/#exams") },
            { name: exam.shortName, url: pageUrl },
          ]),
          buildHowToSchema({
            name: `How to Resize ${exam.shortName} Photo & Signature Online`,
            description: exam.metaDescription,
            steps: howToSteps,
          }),
          buildFaqSchema(exam.faqs),
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400"
        >
          <Link href="/" className="hover:text-orange-600">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/#exams" className="hover:text-orange-600">
            Exam Resizers
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-slate-900 dark:text-white">{exam.shortName}</span>
        </nav>

        {/* Hero Header */}
        <header className="mb-6">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-extrabold text-orange-800 dark:bg-orange-500/20 dark:text-orange-300">
              {exam.category}
            </span>
            <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
              {exam.authority}
            </span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {exam.fullName}
          </h1>
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {exam.heroSubtitle}
          </p>
        </header>

        {/* Optional Live Photo Portal Notice */}
        {exam.livePhotoAlert ? (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-300/80 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/30 dark:text-amber-200">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <strong className="font-extrabold">2026 Official Portal Update: </strong>
              {exam.livePhotoAlert}
            </div>
          </div>
        ) : null}

        {/* Interactive Pre-Configured Studio */}
        <ExamPhotoStudio initialExamSlug={exam.slug} />

        <AdSlot slotId={`exam-${exam.slug}-mid`} format="horizontal" />

        {/* Official Specification Breakdown Table */}
        <section className="mt-12">
          <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
            Official {exam.shortName} Upload Specifications (2026)
          </h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-[#FAF9F6] text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">Document Type</th>
                  <th className="px-5 py-3.5">Dimensions</th>
                  <th className="px-5 py-3.5">File Size (KB)</th>
                  <th className="px-5 py-3.5">DPI Metadata</th>
                  <th className="px-5 py-3.5">Format</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                {exam.presets.map((p) => (
                  <tr key={p.id}>
                    <td className="px-5 py-3.5 font-bold text-slate-900 dark:text-white">
                      {p.label}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-700 dark:text-slate-300">
                      {p.widthPx}×{p.heightPx} px ({p.physicalSize})
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      {p.minKB} KB – {p.maxKB} KB
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-orange-700 dark:text-orange-400">
                      {p.dpi} DPI
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs">JPEG (.jpg)</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Two-Column Guidelines vs Common Rejection Reasons */}
        <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200/80 bg-white p-6 dark:border-emerald-900/50 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              Official {exam.shortName} Guidelines
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              {exam.officialNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-red-200/80 bg-white p-6 dark:border-red-900/50 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
              <XCircle className="h-5 w-5 text-red-600" />
              Top Reasons Forms Get Rejected
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              {exam.rejectionReasons.map((reason) => (
                <li key={reason} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Step-by-Step How-To */}
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            How to Resize {exam.shortName} Photo &amp; Signature in 30 Seconds
          </h2>
          <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {howToSteps.map((step, i) => (
              <li
                key={step.name}
                className="rounded-xl border border-slate-200/80 bg-[#FAF9F6] p-4 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-extrabold text-white dark:bg-orange-600">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-sm font-extrabold text-slate-900 dark:text-white">
                  {step.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Exam-Specific FAQs */}
        <section className="mt-10">
          <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
            {exam.shortName} Upload FAQs
          </h2>
          <div className="mt-4 space-y-3">
            {exam.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <summary className="cursor-pointer list-none font-bold text-slate-900 marker:hidden dark:text-white">
                  <div className="flex items-center justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="text-xl font-normal text-orange-600 transition group-open:rotate-45">
                      +
                    </span>
                  </div>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Internal Linking Mesh: Related Exams + Companion Tools */}
        <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Related Exam &amp; Portal Resizers
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {relatedExams.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/exam/${rel.slug}/`}
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-orange-400 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="font-bold text-slate-900 group-hover:text-orange-600 dark:text-white">
                      {rel.shortName} Resizer
                    </div>
                    <div className="font-mono text-xs text-slate-500">{rel.badgeText}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-orange-600" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Need PDFs or Age Check?
            </h2>
            <div className="mt-4 space-y-3">
              <Link
                href="/tools/pdf-tools/"
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-orange-400 dark:border-slate-800 dark:bg-slate-900"
              >
                <FileText className="h-5 w-5 text-orange-600" />
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Compress Certificate PDF (100–300 KB)
                  </div>
                  <div className="text-xs text-slate-500">Marksheets, Caste &amp; Aadhaar PDFs</div>
                </div>
              </Link>
              <Link
                href="/tools/age-calculator/"
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-orange-400 dark:border-slate-800 dark:bg-slate-900"
              >
                <Calculator className="h-5 w-5 text-orange-600" />
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Exam Age Eligibility Calculator
                  </div>
                  <div className="text-xs text-slate-500">Check exact age &amp; category relaxation</div>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
