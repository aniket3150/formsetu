import type { Metadata } from "next";
import { SITE_CONFIG, absoluteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of Use and official portal specification disclaimer for FormSetu free online exam tools.",
  alternates: { canonical: absoluteUrl("/terms/") },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        Terms of Use
      </h1>
      <p className="mt-2 font-mono text-xs text-slate-500">Last Updated: December 26, 2026</p>

      <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
        <section>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            1. Independent Informational &amp; Utility Service
          </h2>
          <p className="mt-2">
            {SITE_CONFIG.name} provides free browser-based photo, signature, PDF, and calculator
            utilities for personal, educational, and CSC/cyber-cafe convenience. We are an
            independent website and are not affiliated with SSC, UPSC, NTA, IBPS, RRB, SBI, UTIITSL,
            Protean eGov, or any government body.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            2. User Verification Responsibility
          </h2>
          <p className="mt-2">
            Recruitment agencies occasionally revise photo dimensions, KB ranges, age cutoffs, or
            tax slabs in new notifications. While we keep our presets carefully updated, you are
            responsible for reviewing the final official notification and visually checking every
            downloaded image, PDF, or calculation before final submission.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            3. Acceptable Use &amp; Warranty Disclaimer
          </h2>
          <p className="mt-2">
            All tools are provided &ldquo;as is&rdquo; without warranties of any kind. Do not use
            these tools to forge, falsify, or tamper with official identity documents.
          </p>
        </section>
      </div>
    </div>
  );
}
