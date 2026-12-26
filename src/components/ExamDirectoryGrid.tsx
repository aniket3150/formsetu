"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import {
  EXAM_CATEGORIES,
  EXAM_SPECS,
  type ExamCategory,
} from "@/data/exam-presets";

export function ExamDirectoryGrid() {
  const [category, setCategory] = useState<"All" | ExamCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXAM_SPECS.filter((exam) => {
      const catMatch = category === "All" || exam.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        exam.shortName.toLowerCase().includes(q) ||
        exam.fullName.toLowerCase().includes(q) ||
        exam.authority.toLowerCase().includes(q) ||
        exam.badgeText.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(["All", ...EXAM_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                category === cat
                  ? "bg-slate-900 text-white shadow-sm dark:bg-orange-600"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-orange-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter SSC, PAN 300 DPI, NEET..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-3.5 text-sm text-slate-900 outline-none focus:border-orange-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((exam) => (
          <Link
            key={exam.slug}
            href={`/exam/${exam.slug}/`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 transition hover:-translate-y-0.5 hover:border-orange-400 hover:shadow-lg hover:shadow-orange-500/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-orange-500/60"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  {exam.category}
                </span>
                <span className="font-mono text-[11px] font-bold text-orange-700 dark:text-orange-400">
                  {exam.badgeText}
                </span>
              </div>
              <h3 className="mt-2.5 text-base font-extrabold text-slate-900 group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">
                {exam.shortName}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {exam.authority}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs font-bold text-slate-700 group-hover:text-orange-600 dark:border-slate-800 dark:text-slate-300 dark:group-hover:text-orange-400">
              <span>{exam.presets.length} Official Presets</span>
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          No exam preset matched &ldquo;{query}&rdquo;. Try our{" "}
          <Link href="/tools/image-resizer/" className="font-bold text-orange-600 underline">
            Universal Custom KB &amp; DPI Resizer
          </Link>{" "}
          for any custom size!
        </div>
      ) : null}
    </div>
  );
}
