import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PdfStudio } from "@/components/PdfStudio";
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
    question: "How do I convert my 10th marksheet or caste certificate photo to a PDF under 100 KB / 300 KB?",
    answer:
      "Select 'Images → Exact-KB PDF', upload 1 or more photos of your marksheet/Aadhaar/certificate, choose 100 KB (BPSC), 200 KB, or 300 KB (NTA/UPSC/NSDL), and click Create PDF. Everything is automatically scaled and compressed locally.",
  },
  {
    question: "Are my Aadhaar, PAN, or marksheet PDFs uploaded to any server?",
    answer:
      "Never! FormSetu runs the entire PDF generator, merger, and page splitter purely inside your browser using JavaScript — zero bytes are transmitted over the internet.",
  },
  {
    question: "Can I reorder pages before merging multiple PDFs?",
    answer:
      "Yes, use the Up/Down arrow buttons next to each uploaded PDF or image to arrange pages in exact counselling/verification order.",
  },
];

export const metadata: Metadata = {
  title: "Exam Certificate PDF Studio — Image to 100KB/300KB PDF, Merge & Split Free",
  description:
    "100% private browser-only PDF tools for Indian exams: convert marksheet/Aadhaar photos to exact 100KB, 200KB, or 300KB A4 PDF, merge PDFs, or split/extract pages free.",
  alternates: { canonical: absoluteUrl("/tools/pdf-tools/") },
};

export default function PdfToolsPage() {
  const url = absoluteUrl("/tools/pdf-tools/");
  return (
    <>
      <JsonLd
        data={[
          buildWebAppSchema({
            name: "FormSetu Client-Side Exam PDF Studio",
            description:
              "Convert marksheet/certificate images to exact 100KB/200KB/300KB A4 PDF, merge PDFs, and split PDF pages 100% locally in your browser.",
            url,
          }),
          buildBreadcrumbSchema([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Exam PDF Studio", url },
          ]),
          buildFaqSchema(FAQS),
        ]}
      />
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-orange-600">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-slate-900 dark:text-white">Exam PDF Studio</span>
        </nav>

        <header className="mb-6 max-w-3xl">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Exam Certificate PDF Studio (100% On-Device)
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Convert marksheet, Aadhaar, Caste &amp; Income photos into clean A4 PDFs strictly under{" "}
            <strong className="text-slate-900 dark:text-white">100 KB, 200 KB, 300 KB, or 500 KB</strong>,
            merge multiple certificates, or extract admit-card pages — with zero server upload.
          </p>
        </header>

        <PdfStudio />
        <AdSlot slotId="tool-pdf-bottom" format="horizontal" />

        <section className="mt-12 max-w-3xl space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            PDF Studio FAQs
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
