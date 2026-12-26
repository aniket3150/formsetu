import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ExamPhotoStudio } from "@/components/ExamPhotoStudio";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebAppSchema,
} from "@/lib/site-config";

const FAQS = [
  {
    question: "How do I turn a grey phone photo of my signature into pure white background?",
    answer:
      "Upload your signature photo above (or click 'Try Demo Shadowed Signature'). Our Pure White Paper Cleaner is automatically enabled — it removes shadows, uneven phone lighting, and notebook lines while boosting your ink to crisp black.",
  },
  {
    question: "Can it simultaneously resize my signature to 10–20 KB for SSC / IBPS or 30–49 KB for RRB?",
    answer:
      "Yes! Use the Exam Switcher at the top of the studio to select SSC, IBPS, RRB, UPSC, or PAN UTIITSL (600 DPI) and your cleaned signature is sized to the exact portal limit automatically.",
  },
  {
    question: "Is my signature safe and private?",
    answer:
      "100% private. Your signature never leaves your device — zero server upload, zero cloud logging.",
  },
];

export const metadata: Metadata = {
  title: "Signature Pure White Background Cleaner & Exam Resizer — Free Online",
  description:
    "Remove grey phone shadows & notebook lines from your signature photo. Convert to pure #FFFFFF white paper + sharp black ink + exact 10–20 KB / 30–49 KB / 600 DPI online.",
  alternates: { canonical: absoluteUrl("/tools/signature-cleaner/") },
};

export default function SignatureCleanerPage() {
  const url = absoluteUrl("/tools/signature-cleaner/");
  return (
    <>
      <JsonLd
        data={[
          buildWebAppSchema({
            name: "FormSetu Signature Pure White Background Cleaner",
            description:
              "Clean shadowed phone photos of signatures into pure #FFFFFF white background JPEGs sized for SSC, IBPS, RRB, UPSC & PAN portals.",
            url,
          }),
          buildBreadcrumbSchema([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Signature White Background Cleaner", url },
          ]),
          buildFaqSchema(FAQS),
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-orange-600">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-slate-900 dark:text-white">Signature Cleaner</span>
        </nav>

        <header className="mb-6 max-w-3xl">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Signature Pure White Background Cleaner &amp; Resizer
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Turn any shadowed smartphone photo of your signature into a flatbed-scanner-grade pure{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">#FFFFFF</code>{" "}
            JPEG with razor-sharp black ink — sized directly for SSC, IBPS, RRB, UPSC &amp; PAN
            Card portals.
          </p>
        </header>

        <ExamPhotoStudio mode="signature" initialExamSlug="ssc-cgl-photo-signature-resizer" />
        <AdSlot slotId="tool-sign-bottom" format="horizontal" />

        <section className="mt-12 max-w-3xl space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Signature Cleaner FAQs
          </h2>
          {FAQS.map((f) => (
            <details
              key={f.question}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <summary className="cursor-pointer font-bold text-slate-900 dark:text-white">
                {f.question}
              </summary>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{f.answer}</p>
            </details>
          ))}
        </section>
      </div>
    </>
  );
}
