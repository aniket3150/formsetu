import Link from "next/link";
import {
  ShieldCheck,
  Zap,
  CheckCircle2,
  XCircle,
  ArrowRight,
  PenTool,
  Calendar,
  FileText,
  Calculator,
  IndianRupee,
  GraduationCap,
  BookOpen,
  SlidersHorizontal,
} from "lucide-react";
import { ExamPhotoStudio } from "@/components/ExamPhotoStudio";
import { ExamDirectoryGrid } from "@/components/ExamDirectoryGrid";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES } from "@/data/guides";
import {
  absoluteUrl,
  buildFaqSchema,
  buildWebAppSchema,
} from "@/lib/site-config";

const HOME_FAQS = [
  {
    question: "How is FormSetu better than ordinary exam photo resizers?",
    answer:
      "Most online resizers upload your private photos to unknown servers, strip DPI metadata to 72 DPI (causing instant UTIITSL PAN rejection), and accidentally shrink crisp signatures below minimum KB floors (like SSC 10–20 KB or RRB 30–49 KB). FormSetu runs 100% locally in your browser, patches real binary JFIF 200/300/600 DPI headers, enforces BOTH minimum and maximum KB bounds, cleans grey phone signature shadows to pure white, and adds official Name & Date (DOP) strips.",
  },
  {
    question: "Are my photos, signatures, PAN or Aadhaar documents uploaded anywhere?",
    answer:
      "Never. Every single pixel resize, DPI binary patch, signature background cleanup, and PDF conversion runs completely inside your device's browser RAM. Even if you disconnect your internet after loading the page, the tools still work!",
  },
  {
    question: "Does it fix the UTIITSL 300 DPI Photo and 600 DPI Signature error?",
    answer:
      "Yes! FormSetu directly injects true big-endian 300 DPI and 600 DPI values into the JPEG JFIF APP0 header bytes and reads them back to display a live Verified DPI badge before download.",
  },
  {
    question: "Can I resize my signature from a phone photo without a scanner?",
    answer:
      "Yes. Snap a photo of your signature on plain white paper, upload it, and turn on our Pure White Paper Cleaner. It adaptively removes grey phone shadows and ruled lines while keeping ink razor-sharp.",
  },
  {
    question: "Is FormSetu free for students and cyber cafes / CSC centers?",
    answer:
      "Yes — 100% free with unlimited downloads, zero watermarks, zero logins, and fast keyboard Ctrl+V paste support built for both students on mobile and high-volume cyber cafes.",
  },
];

const SUITE_TOOLS = [
  {
    href: "/tools/signature-cleaner/",
    title: "Signature White-Paper Cleaner",
    desc: "Turn grey/shadowed phone photos of signatures into pure #FFFFFF white background + deep black ink.",
    badge: "SSC / IBPS / RRB",
    icon: PenTool,
  },
  {
    href: "/tools/name-date-photo/",
    title: "Name & Date of Photo (DOP) Maker",
    desc: "Add official crisp white bottom banner with Candidate Name & DOP date for UPSC, NEET & NDA.",
    badge: "UPSC / NEET",
    icon: Calendar,
  },
  {
    href: "/tools/image-resizer/",
    title: "Universal Exact-KB & DPI Resizer",
    desc: "Custom pixels, exact min–max KB targeting, and real 100–600 DPI JFIF header patching.",
    badge: "Any Portal",
    icon: SlidersHorizontal,
  },
  {
    href: "/tools/pdf-tools/",
    title: "Exam Certificate PDF Studio",
    desc: "Convert marksheets/Aadhaar into A4 PDF under 100/200/300 KB, plus Merge & Split PDFs offline.",
    badge: "100–300 KB PDF",
    icon: FileText,
  },
  {
    href: "/tools/age-calculator/",
    title: "Govt Exam Age Eligibility Checker",
    desc: "Exact Years/Months/Days on official cutoff dates + OBC/SC/ST relaxation across 12 major exams.",
    badge: "2026 Cutoffs",
    icon: Calculator,
  },
  {
    href: "/tools/salary-calculator/",
    title: "In-Hand Salary & 7th CPC Estimator",
    desc: "FY 2026–27 New vs Old Tax Regime comparator + Central Govt Pay Level 1–10 in-hand salary.",
    badge: "FY 2026–27",
    icon: IndianRupee,
  },
  {
    href: "/tools/cgpa-calculator/",
    title: "CGPA & Marks to Percentage",
    desc: "Exact CBSE (×9.5), VTU, AKTU, DU, Mumbai Univ, SPPU & KTU formulas for exam forms.",
    badge: "7+ Univs",
    icon: GraduationCap,
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebAppSchema({
            name: "FormSetu — Indian Exam Photo, Signature, DPI & PDF Studio",
            description:
              "Free browser-based photo & signature resizer with real 200/300/600 DPI patching, dual-bound KB targeting, white-paper cleaner, and PDF compression.",
            url: absoluteUrl("/"),
          }),
          buildFaqSchema(HOME_FAQS),
        ]}
      />

      {/* HERO + INSTANT INTERACTIVE STUDIO ABOVE THE FOLD */}
      <section className="bg-precision-grid relative overflow-hidden border-b border-slate-200/80 pb-14 pt-8 sm:pb-16 sm:pt-10 dark:border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-orange-200 bg-orange-50/90 px-3.5 py-1 text-xs font-bold text-orange-800 dark:border-orange-900/60 dark:bg-orange-950/50 dark:text-orange-300">
              <Zap className="h-3.5 w-3.5" />
              <span>20+ Official 2026 Presets</span>
              <span className="text-orange-300 dark:text-orange-700">•</span>
              <span>Real 300/600 DPI Patch</span>
              <span className="text-orange-300 dark:text-orange-700">•</span>
              <span>Zero Server Upload</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Zero Form Rejections.{" "}
              <span className="text-orange-600 dark:text-orange-500">
                Portal-Ready Photos, Signatures &amp; PDFs
              </span>{" "}
              in Seconds.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Exact KB bounds, verified 200/300/600 DPI metadata, 1-click white-paper signature
              cleanup &amp; Name/Date strips for{" "}
              <strong className="text-slate-900 dark:text-white">
                SSC, UPSC, NEET, JEE, PAN (UTIITSL/NSDL), IBPS, RRB &amp; Passport
              </strong>
              . 100% free &amp; private inside your browser.
            </p>
          </div>

          {/* Instant Live Studio right in Hero */}
          <div className="mt-8">
            <ExamPhotoStudio />
          </div>

          {/* Quick Trust Metrics Strip */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { title: "0 Bytes Uploaded", sub: "Runs offline inside browser RAM" },
              { title: "Real JFIF DPI", sub: "Verified 200 / 300 / 600 DPI headers" },
              { title: "Min + Max KB Lock", sub: "Never fails 'under 10/20/30 KB' errors" },
              { title: "Zero Watermarks", sub: "Free forever for students & CSCs" },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdSlot slotId="home-top-banner" format="horizontal" />

        {/* ALL 20 OFFICIAL EXAM & PORTAL RESIZERS */}
        <section id="exams" className="py-14">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                Dedicated Portal Presets
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Choose Your Exam or Govt Portal
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Every portal below opens with exact official dimensions, KB limits, DPI metadata,
                and rejection checklist pre-loaded.
              </p>
            </div>
          </div>
          <ExamDirectoryGrid />
        </section>

        {/* COMPLETE TOOL & CALCULATOR SUITE */}
        <section className="border-t border-slate-200/80 py-14 dark:border-slate-800">
          <div className="mb-8">
            <span className="text-xs font-extrabold uppercase tracking-widest text-orange-600 dark:text-orange-400">
              Complete Utility Suite
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              PDF Tools, Signature Cleaner &amp; Indian Calculators
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SUITE_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-orange-400 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-orange-500/60"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition group-hover:bg-orange-600 group-hover:text-white dark:bg-orange-500/15 dark:text-orange-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {tool.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-extrabold text-slate-900 group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">
                      {tool.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {tool.desc}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-600 dark:text-orange-400">
                    Open Free Tool <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* WHY FORMSETU BEATS EVERY EXISTING WEBSITE IN THE MARKET */}
        <section className="border-t border-slate-200/80 py-14 dark:border-slate-800">
          <div className="mb-8 max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-orange-600 dark:text-orange-400">
              Engineering Difference
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Why FormSetu Passes Portals Where Other Resizers Fail
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-[#FAF9F6] text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                <tr>
                  <th className="px-6 py-4">Feature</th>
                  <th className="px-6 py-4 text-emerald-700 dark:text-emerald-400">FormSetu Studio</th>
                  <th className="px-6 py-4 text-slate-500">Typical Online Resizers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                {[
                  [
                    "Privacy & Document Security",
                    "100% browser-only (zero upload — works offline)",
                    "Uploads your Aadhaar/Photo/Signature to remote servers",
                  ],
                  [
                    "UTIITSL 300 DPI / 600 DPI Metadata",
                    "True binary JFIF APP0 header patch + live verification",
                    "Outputs default 72/96 DPI → rejected by PAN portal",
                  ],
                  [
                    "Minimum KB Compliance (RRB 30–49 KB, IBPS 10–20 KB)",
                    "Dual-bound engine guarantees file never drops below min KB",
                    "Compresses signatures to 5–8 KB → portal rejects",
                  ],
                  [
                    "Shadowed Phone Signature Cleanup",
                    "Adaptive pure #FFFFFF paper whitener + black ink boost",
                    "Keeps grey indoor shadows & ruled notebook lines",
                  ],
                  [
                    "Name & Date of Photo (DOP) Strip",
                    "Built-in crisp UPSC/NEET bottom banner generator",
                    "Requires separate editing apps or paid Photoshop work",
                  ],
                ].map(([feat, ours, theirs]) => (
                  <tr key={feat}>
                    <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">{feat}</td>
                    <td className="px-6 py-4 font-semibold text-emerald-800 dark:text-emerald-300">
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        {ours}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-2">
                        <XCircle className="h-4 w-4 shrink-0 text-slate-400" />
                        {theirs}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* AUTHORITY SEO GUIDES */}
        <section className="border-t border-slate-200/80 py-14 dark:border-slate-800">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                Rejection-Proof Guides
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Official 2026 Size Charts &amp; Error Fixes
              </h2>
            </div>
            <Link
              href="/guides/"
              className="hidden text-sm font-bold text-orange-600 hover:underline sm:inline-flex sm:items-center sm:gap-1"
            >
              All Guides <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {GUIDES.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}/`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-orange-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-orange-600 dark:text-orange-400">
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5" />
                      {g.category}
                    </span>
                    <span className="font-mono text-slate-400">{g.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-base font-extrabold leading-snug text-slate-900 group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">
                    {g.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{g.excerpt}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-slate-900 group-hover:text-orange-600 dark:text-slate-200">
                  Read Full Guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <AdSlot slotId="home-mid-banner" format="horizontal" />

        {/* HOMEPAGE FAQs */}
        <section className="border-t border-slate-200/80 py-14 dark:border-slate-800">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 space-y-3">
              {HOME_FAQS.map((faq) => (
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
          </div>
        </section>
      </div>
    </>
  );
}
