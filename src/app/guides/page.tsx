import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { GUIDES } from "@/data/guides";
import { absoluteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Indian Exam Form Guides, 2026 Size Charts & Portal Error Fixes",
  description:
    "Step-by-step guides to fix UTIITSL 300/600 DPI PAN errors, remove signature shadows, and check official 2026 photo & signature size limits across 20+ Indian exams.",
  alternates: { canonical: absoluteUrl("/guides/") },
};

export default function GuidesIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <span className="text-xs font-extrabold uppercase tracking-widest text-orange-600 dark:text-orange-400">
          FormSetu Knowledge Hub
        </span>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Exam Photo Guides, Size Charts &amp; Error Fixes
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Practical, up-to-date tutorials to help Indian students and CSC operators pass strict
          portal validations on the first attempt.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {GUIDES.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}/`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-orange-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-orange-600 dark:text-orange-400">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" />
                  {g.category}
                </span>
                <span className="font-mono text-slate-400">{g.readTime}</span>
              </div>
              <h2 className="mt-3 text-lg font-extrabold leading-snug text-slate-900 group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">
                {g.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {g.excerpt}
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-900 group-hover:text-orange-600 dark:text-slate-200">
              Read Complete Guide <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
