import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SalaryCalculatorTool } from "@/components/SalaryCalculatorTool";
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
    question: "Is salary up to ₹12.75 Lakh tax-free under the New Tax Regime?",
    answer:
      "Yes! For salaried taxpayers under the updated New Tax Regime, the ₹75,000 Standard Deduction plus Section 87A rebate up to ₹12,00,000 taxable income means zero income tax up to ₹12.75 Lakh gross salary.",
  },
  {
    question: "How is 7th CPC Central Govt in-hand salary calculated?",
    answer:
      "Gross monthly salary equals Basic Pay + Dearness Allowance (DA%) + HRA (30% X-city, 20% Y-city, 10% Z-city) + Transport Allowance. Monthly in-hand deducts 10% NPS on (Basic+DA), CGHS, and applicable income tax.",
  },
];

export const metadata: Metadata = {
  title: "India In-Hand Salary Calculator FY 2026–27 (New vs Old Tax & 7th CPC Govt)",
  description:
    "Calculate monthly in-hand salary from CTC in India for FY 2026–27. Compare New Tax Regime (zero tax up to ₹12.75L) vs Old Tax Regime, plus 7th CPC Govt Job Pay Level 1–10 salary.",
  alternates: { canonical: absoluteUrl("/tools/salary-calculator/") },
};

export default function SalaryCalculatorPage() {
  const url = absoluteUrl("/tools/salary-calculator/");
  return (
    <>
      <JsonLd
        data={[
          buildWebAppSchema({
            name: "FormSetu India In-Hand Salary & 7th CPC Calculator",
            description:
              "Compare FY 2026-27 New vs Old Tax Regime monthly in-hand salary and estimate 7th CPC Central Govt Pay Level 1-10 in-hand pay.",
            url,
            category: "FinanceApplication",
          }),
          buildBreadcrumbSchema([
            { name: "Home", url: absoluteUrl("/") },
            { name: "In-Hand Salary & Tax Calculator", url },
          ]),
          buildFaqSchema(FAQS),
        ]}
      />
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-orange-600">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-slate-900 dark:text-white">Salary &amp; Tax Calculator</span>
        </nav>

        <header className="mb-6 max-w-3xl">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            India In-Hand Salary, Tax Regime &amp; 7th CPC Calculator
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Instantly compare FY 2026–27 New vs Old Income Tax regimes on your private CTC — or
            estimate monthly in-hand pay for SSC, Railway, Banking &amp; UPSC Central Govt Pay
            Levels.
          </p>
        </header>

        <SalaryCalculatorTool />
        <AdSlot slotId="tool-salary-bottom" format="horizontal" />

        <section className="mt-10 max-w-3xl space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Salary &amp; Tax FAQs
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
