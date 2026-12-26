import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CgpaCalculatorTool } from "@/components/CgpaCalculatorTool";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildWebAppSchema,
} from "@/lib/site-config";

export const metadata: Metadata = {
  title: "CGPA to Percentage Calculator India (CBSE, VTU, AKTU, DU, Mumbai Univ)",
  description:
    "Convert CGPA or SGPA to exact Percentage for SSC, UPSC, GATE, CAT & IBPS forms using official CBSE (×9.5), VTU, AKTU, Delhi Univ, Mumbai Univ, SPPU & KTU formulas.",
  alternates: { canonical: absoluteUrl("/tools/cgpa-calculator/") },
};

export default function CgpaCalculatorPage() {
  const url = absoluteUrl("/tools/cgpa-calculator/");
  return (
    <>
      <JsonLd
        data={[
          buildWebAppSchema({
            name: "FormSetu Indian University CGPA & Marks Percentage Calculator",
            description:
              "Convert CGPA/SGPA and marks to exact percentage using official Indian university formulas.",
            url,
          }),
          buildBreadcrumbSchema([
            { name: "Home", url: absoluteUrl("/") },
            { name: "CGPA to Percentage Calculator", url },
          ]),
        ]}
      />
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-orange-600">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-slate-900 dark:text-white">CGPA to Percentage</span>
        </nav>

        <header className="mb-6 max-w-3xl">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            CGPA / SGPA &amp; Marks to Percentage Calculator
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Accurately compute your aggregate percentage for SSC, UPSC, IBPS, GATE &amp; CAT
            application forms with verified Indian university conversion formulas.
          </p>
        </header>

        <CgpaCalculatorTool />
        <AdSlot slotId="tool-cgpa-bottom" format="horizontal" />
      </div>
    </>
  );
}
