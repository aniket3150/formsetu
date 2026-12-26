import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AgeCalculatorTool } from "@/components/AgeCalculatorTool";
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
    question: "How is age calculated for SSC, UPSC, RRB, and IBPS exams?",
    answer:
      "Every recruitment notification specifies an exact 'Crucial / Cutoff Date' (commonly 1 January, 1 July, or 1 August of the exam year). Your exact Years, Months, and Days as on that date determine whether you meet the upper and lower age limits.",
  },
  {
    question: "How much upper age relaxation is given for OBC, SC/ST, and PwBD?",
    answer:
      "Under standard Central Government rules, OBC (Non-Creamy Layer) receives +3 years, SC/ST receives +5 years, and PwBD receives +10 years upper age relaxation (note: Defence exams like NDA/CDS do not grant category age relaxation).",
  },
];

export const metadata: Metadata = {
  title: "Govt Exam Age Eligibility Calculator 2026 (SSC, UPSC, RRB, IBPS, NDA)",
  description:
    "Calculate exact age in Years, Months & Days as on any cutoff date and check instant eligibility across 12 Indian government exams with OBC (+3), SC/ST (+5) & PwBD relaxation.",
  alternates: { canonical: absoluteUrl("/tools/age-calculator/") },
};

export default function AgeCalculatorPage() {
  const url = absoluteUrl("/tools/age-calculator/");
  return (
    <>
      <JsonLd
        data={[
          buildWebAppSchema({
            name: "FormSetu Govt Exam Age Eligibility Calculator",
            description:
              "Calculate exact age on official cutoff dates and verify eligibility across SSC, UPSC, RRB, IBPS, SBI, NDA & State PCS with category relaxation.",
            url,
          }),
          buildBreadcrumbSchema([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Exam Age Eligibility Calculator", url },
          ]),
          buildFaqSchema(FAQS),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-orange-600">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-slate-900 dark:text-white">Exam Age Calculator</span>
        </nav>

        <header className="mb-6 max-w-3xl">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Govt Exam Age Eligibility Calculator (2026)
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Find your exact age in Years, Months &amp; Days as on any exam cutoff date and check
            eligibility across 12 major Indian exams with automatic category relaxation.
          </p>
        </header>

        <AgeCalculatorTool />
        <AdSlot slotId="tool-age-bottom" format="horizontal" />

        <div className="mt-8 flex flex-wrap gap-3 text-xs font-bold">
          <Link href="/tools/salary-calculator/" className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-700 hover:border-orange-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            → Try In-Hand Salary &amp; 7th CPC Calculator
          </Link>
          <Link href="/tools/cgpa-calculator/" className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-700 hover:border-orange-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            → Try CGPA to Percentage Calculator
          </Link>
        </div>
      </div>
    </>
  );
}
