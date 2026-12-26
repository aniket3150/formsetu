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
    question: "How do I resize an image to an exact KB range like 20 KB to 50 KB?",
    answer:
      "Upload your photo, set Min Size = 20 KB and Max Size = 50 KB (or pick any preset), and FormSetu binary-searches JPEG quality to land cleanly inside your exact KB window.",
  },
  {
    question: "Can I change image DPI to 200 DPI, 300 DPI, or 600 DPI online?",
    answer:
      "Yes! Select 200, 300, or 600 DPI under Size & DPI. FormSetu writes real binary JFIF APP0 DPI headers directly into your JPEG file and reads them back to confirm compliance.",
  },
  {
    question: "Does it convert PNG or WebP images to JPEG for government forms?",
    answer:
      "Yes, choose JPEG (.jpg) format and FormSetu converts transparent PNGs onto a crisp pure white background automatically.",
  },
];

export const metadata: Metadata = {
  title: "Universal Image Resizer to Exact KB, Pixels & 300/600 DPI — Free Online",
  description:
    "Resize any photo or signature to exact KB (10KB, 20KB, 50KB, 100KB, 200KB), custom pixels & real 200/300/600 DPI metadata offline inside your browser.",
  alternates: { canonical: absoluteUrl("/tools/image-resizer/") },
};

export default function UniversalImageResizerPage() {
  const url = absoluteUrl("/tools/image-resizer/");
  return (
    <>
      <JsonLd
        data={[
          buildWebAppSchema({
            name: "FormSetu Universal Exact-KB & DPI Image Resizer",
            description:
              "Resize any image to exact Min-Max KB, custom pixel dimensions, and true 200/300/600 DPI metadata inside your browser.",
            url,
          }),
          buildBreadcrumbSchema([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Universal KB & DPI Resizer", url },
          ]),
          buildFaqSchema(FAQS),
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-orange-600">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-slate-900 dark:text-white">Universal KB &amp; DPI Resizer</span>
        </nav>

        <header className="mb-6 max-w-3xl">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Universal Exact-KB, Pixel &amp; DPI Image Resizer
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Compress or resize any photo, signature, or document scan to exact pixel dimensions,
            strict min–max KB bounds, and verified 100–600 DPI JFIF metadata — 100% locally in your
            browser.
          </p>
        </header>

        <ExamPhotoStudio mode="universal" />
        <AdSlot slotId="tool-resizer-bottom" format="horizontal" />

        <section className="mt-12 max-w-3xl space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Frequently Asked Questions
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
