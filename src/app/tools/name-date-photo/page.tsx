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
    question: "Which Indian exams require Name and Date of Photo (DOP) printed on the photo?",
    answer:
      "UPSC CSE / NDA / CDS / OTR, NTA NEET UG (both Passport and 4×6 Postcard photos), and several State PSC and recruitment boards mandate Candidate Name and Date of Photograph clearly visible on a white strip at the bottom.",
  },
  {
    question: "Will adding the Name & Date strip cover my chin or distort my face?",
    answer:
      "No. FormSetu neatly allocates a proportional white label strip at the bottom and lets you drag/zoom your face perfectly into the frame above it.",
  },
  {
    question: "What date format should I enter?",
    answer:
      "Use standard Indian format DD-MM-YYYY (e.g., 26-12-2026), representing a recent date within the notification's permitted capture window.",
  },
];

export const metadata: Metadata = {
  title: "Add Name & Date on Passport Photo Online (DOP Maker for UPSC & NEET)",
  description:
    "Free online Name & Date of Photo (DOP) maker for UPSC CSE, NEET UG, NDA, CDS & SSC exams. Adds a crisp white bottom banner with uppercase name, date & exact KB sizing.",
  alternates: { canonical: absoluteUrl("/tools/name-date-photo/") },
};

export default function NameDatePhotoPage() {
  const url = absoluteUrl("/tools/name-date-photo/");
  return (
    <>
      <JsonLd
        data={[
          buildWebAppSchema({
            name: "FormSetu Name & Date of Photo (DOP) Maker",
            description:
              "Add official Name and Date of Photograph (DOP) bottom white strip onto passport & 4x6 postcard photos for UPSC, NEET UG & NDA.",
            url,
          }),
          buildBreadcrumbSchema([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Name & Date on Photo Maker", url },
          ]),
          buildFaqSchema(FAQS),
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-orange-600">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-slate-900 dark:text-white">Name &amp; Date on Photo</span>
        </nav>

        <header className="mb-6 max-w-3xl">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Add Name &amp; Date of Photo (DOP) Strip Online
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Print your Name and Date of Photograph on a crisp white bottom strip — compliant with
            UPSC OTR, NTA NEET UG, NDA/CDS, and State PSC notifications in one click.
          </p>
        </header>

        <ExamPhotoStudio mode="namedate" initialExamSlug="upsc-photo-signature-resizer" />
        <AdSlot slotId="tool-namedate-bottom" format="horizontal" />

        <section className="mt-12 max-w-3xl space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Name &amp; Date Photo FAQs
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
