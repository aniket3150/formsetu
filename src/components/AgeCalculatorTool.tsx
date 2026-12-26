"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, XCircle, Calendar } from "lucide-react";

type Category = "GEN" | "EWS" | "OBC" | "SCST" | "PWBD";

const CATEGORY_RELAXATION: Record<Category, { label: string; extraYears: number }> = {
  GEN: { label: "General / UR", extraYears: 0 },
  EWS: { label: "EWS", extraYears: 0 },
  OBC: { label: "OBC (NCL) (+3 yrs)", extraYears: 3 },
  SCST: { label: "SC / ST (+5 yrs)", extraYears: 5 },
  PWBD: { label: "PwBD (+10 yrs)", extraYears: 10 },
};

const EXAM_RULES = [
  { name: "SSC CGL (Posts 18–30)", min: 18, max: 30, relax: true },
  { name: "SSC CGL (JSO / AAO 18–32)", min: 18, max: 32, relax: true },
  { name: "SSC CHSL / MTS", min: 18, max: 27, relax: true },
  { name: "SSC GD Constable", min: 18, max: 23, relax: true },
  { name: "UPSC CSE (IAS / IPS)", min: 21, max: 32, relax: true },
  { name: "RRB NTPC (Graduate)", min: 18, max: 33, relax: true },
  { name: "RRB NTPC (12th Level)", min: 18, max: 30, relax: true },
  { name: "IBPS PO / SBI PO", min: 20, max: 30, relax: true },
  { name: "IBPS Clerk / SBI Clerk", min: 20, max: 28, relax: true },
  { name: "UPSC NDA (No Relaxation)", min: 16.5, max: 19.5, relax: false },
  { name: "UPSC CDS (IMA / OTA)", min: 19, max: 25, relax: false },
  { name: "BPSC / UPPSC State PCS", min: 21, max: 37, relax: true },
];

function computeExactAge(dobStr: string, cutoffStr: string) {
  const dob = new Date(dobStr + "T00:00:00");
  const cutoff = new Date(cutoffStr + "T00:00:00");
  if (Number.isNaN(dob.getTime()) || Number.isNaN(cutoff.getTime()) || cutoff < dob) {
    return null;
  }

  let years = cutoff.getFullYear() - dob.getFullYear();
  let months = cutoff.getMonth() - dob.getMonth();
  let days = cutoff.getDate() - dob.getDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(cutoff.getFullYear(), cutoff.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalDays = Math.floor((cutoff.getTime() - dob.getTime()) / (1000 * 60 * 60 * 24));
  const decimalYears = years + months / 12 + days / 365.25;

  return { years, months, days, totalDays, decimalYears };
}

export function AgeCalculatorTool() {
  const [dob, setDob] = useState("2001-06-15");
  const [cutoff, setCutoff] = useState("2026-08-01");
  const [category, setCategory] = useState<Category>("GEN");

  const age = useMemo(() => computeExactAge(dob, cutoff), [dob, cutoff]);
  const extraYears = CATEGORY_RELAXATION[category].extraYears;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Your Date of Birth
            </label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-3 font-mono text-sm font-bold text-slate-900 outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Exam Age Cutoff Date
            </label>
            <input
              type="date"
              value={cutoff}
              onChange={(e) => setCutoff(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-3 font-mono text-sm font-bold text-slate-900 outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[
                { label: "01 Jan 2026", val: "2026-01-01" },
                { label: "01 Jul 2026", val: "2026-07-01" },
                { label: "01 Aug 2026 (SSC/UPSC)", val: "2026-08-01" },
                { label: "01 Jan 2027", val: "2027-01-01" },
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  onClick={() => setCutoff(preset.val)}
                  className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:border-orange-400 hover:text-orange-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Reservation Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-3 text-sm font-bold text-slate-900 outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {Object.entries(CATEGORY_RELAXATION).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Exact Age Output Banner */}
        {age ? (
          <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-orange-200/80 bg-orange-50/70 p-5 sm:grid-cols-3 dark:border-orange-900/50 dark:bg-orange-950/30">
            <div className="sm:col-span-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                <Calendar className="h-3.5 w-3.5" />
                Exact Age on Cutoff Date
              </span>
              <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                {age.years} Years, {age.months} Months, {age.days} Days
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-xl bg-white/90 px-4 py-3 font-mono text-xs dark:bg-slate-900/80">
              <span className="text-slate-500">Total Days Lived</span>
              <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                {age.totalDays.toLocaleString("en-IN")} days
              </span>
            </div>
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
            Cutoff date must be after Date of Birth.
          </div>
        )}
      </div>

      {/* Live 12-Exam Eligibility Matrix */}
      {age ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Instant 2026 Govt Exam Age Eligibility Matrix
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Calculated for <strong>{CATEGORY_RELAXATION[category].label}</strong> as on{" "}
                <span className="font-mono">{cutoff}</span> (always verify final notification dates).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EXAM_RULES.map((exam) => {
              const effMax = exam.relax ? exam.max + extraYears : exam.max;
              const eligible = age.decimalYears >= exam.min && age.decimalYears <= effMax;
              const reason =
                age.decimalYears < exam.min
                  ? `Under minimum (${exam.min} yrs)`
                  : age.decimalYears > effMax
                    ? `Over limit (${effMax} yrs)`
                    : `Limit: ${exam.min}–${effMax} yrs`;
              return (
                <div
                  key={exam.name}
                  className={`flex items-start justify-between gap-3 rounded-2xl border p-3.5 ${
                    eligible
                      ? "border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/50 dark:bg-emerald-950/20"
                      : "border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/40"
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {exam.name}
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-slate-600 dark:text-slate-400">
                      {reason}
                    </div>
                  </div>
                  {eligible ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white">
                      <CheckCircle2 className="h-3 w-3" />
                      Eligible
                    </span>
                  ) : (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      <XCircle className="h-3 w-3" />
                      Not Eligible
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
