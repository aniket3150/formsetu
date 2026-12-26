"use client";

import React, { useMemo, useState } from "react";
import { IndianRupee, CheckCircle2 } from "lucide-react";

function formatINR(val: number): string {
  return "₹" + Math.round(val).toLocaleString("en-IN");
}

/**
 * Computes FY 2025-26 / 2026-27 New Tax Regime (₹75k std deduction, 87A rebate up to ₹12L taxable income)
 */
function calcNewRegimeTax(grossSalary: number): number {
  const stdDed = 75000;
  const taxable = Math.max(0, grossSalary - stdDed);
  if (taxable <= 1200000) return 0; // Section 87A rebate (updated Budget 2025/2026)

  let tax = 0;
  const slabs: Array<[number, number, number]> = [
    [400000, 800000, 0.05],
    [800000, 1200000, 0.1],
    [1200000, 1600000, 0.15],
    [1600000, 2000000, 0.2],
    [2000000, 2400000, 0.25],
    [2400000, Infinity, 0.3],
  ];

  for (const [low, high, rate] of slabs) {
    if (taxable > low) {
      tax += (Math.min(taxable, high) - low) * rate;
    }
  }

  // Marginal relief just above ₹12L
  const excessOver12L = taxable - 1200000;
  if (tax > excessOver12L) {
    tax = excessOver12L;
  }

  return tax * 1.04; // 4% Health & Education Cess
}

/**
 * Computes Old Tax Regime (₹50k std deduction + 80C + HRA/80D deductions)
 */
function calcOldRegimeTax(grossSalary: number, deductions: number): number {
  const stdDed = 50000;
  const taxable = Math.max(0, grossSalary - stdDed - deductions);
  if (taxable <= 500000) return 0;

  let tax = 0;
  if (taxable > 250000) tax += (Math.min(taxable, 500000) - 250000) * 0.05;
  if (taxable > 500000) tax += (Math.min(taxable, 1000000) - 500000) * 0.2;
  if (taxable > 1000000) tax += (taxable - 1000000) * 0.3;

  return tax * 1.04;
}

const CPC_LEVELS = [
  { level: "Level 1 (Group D / MTS)", basic: 18000 },
  { level: "Level 2 (LDC / NTPC 12th)", basic: 19900 },
  { level: "Level 4 (PA / SA / Stenographer)", basic: 25500 },
  { level: "Level 5 (Auditor / Sr. Clerk)", basic: 29200 },
  { level: "Level 6 (SI / JE / Asst)", basic: 35400 },
  { level: "Level 7 (SSC CGL Inspector / ASO)", basic: 44900 },
  { level: "Level 8 (AAO / Gazetted)", basic: 47600 },
  { level: "Level 10 (UPSC IAS / IPS / Group A)", basic: 56100 },
];

export function SalaryCalculatorTool() {
  const [mode, setMode] = useState<"private" | "govt">("private");

  // Private CTC inputs
  const [ctc, setCtc] = useState(1200000);
  const [oldDeductions, setOldDeductions] = useState(200000);
  const [includePf, setIncludePf] = useState(true);

  // 7th CPC Govt Job inputs
  const [cpcIndex, setCpcIndex] = useState(5); // Level 7 SSC CGL Inspector
  const [daPercent, setDaPercent] = useState(55);
  const [cityClass, setCityClass] = useState<"X" | "Y" | "Z">("X");

  const privateResult = useMemo(() => {
    const basicAnnual = ctc * 0.4;
    const employerPf = includePf ? Math.min(basicAnnual * 0.12, 21600) : 0;
    const employeePf = includePf ? Math.min(basicAnnual * 0.12, 21600) : 0;
    const profTax = 2400;
    const grossSalary = Math.max(0, ctc - employerPf);

    const newTax = calcNewRegimeTax(grossSalary);
    const oldTax = calcOldRegimeTax(grossSalary, oldDeductions);

    const inHandNewAnnual = grossSalary - employeePf - profTax - newTax;
    const inHandOldAnnual = grossSalary - employeePf - profTax - oldTax;

    return {
      grossSalary,
      employeePf,
      employerPf,
      profTax,
      newTax,
      oldTax,
      inHandNewMonthly: inHandNewAnnual / 12,
      inHandOldMonthly: inHandOldAnnual / 12,
      betterRegime: newTax <= oldTax ? "New Tax Regime" : "Old Tax Regime",
      taxSaved: Math.abs(oldTax - newTax),
    };
  }, [ctc, oldDeductions, includePf]);

  const govtResult = useMemo(() => {
    const basic = CPC_LEVELS[cpcIndex].basic;
    const da = Math.round((basic * daPercent) / 100);
    const hraRate = cityClass === "X" ? 0.3 : cityClass === "Y" ? 0.2 : 0.1;
    const hra = Math.round(basic * hraRate);
    const taBase = basic >= 35400 ? (cityClass === "X" ? 3600 : 1800) : cityClass === "X" ? 1350 : 900;
    const ta = Math.round(taBase * (1 + daPercent / 100));
    const grossMonthly = basic + da + hra + ta;
    const npsDeduction = Math.round((basic + da) * 0.1);
    const cghs = basic >= 44900 ? 650 : 250;
    const annualTax = calcNewRegimeTax(grossMonthly * 12);
    const monthlyTax = Math.round(annualTax / 12);
    const inHandMonthly = grossMonthly - npsDeduction - cghs - monthlyTax;

    return { basic, da, hra, ta, grossMonthly, npsDeduction, cghs, monthlyTax, inHandMonthly };
  }, [cpcIndex, daPercent, cityClass]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800">
        <button
          type="button"
          onClick={() => setMode("private")}
          className={`rounded-xl py-2.5 text-sm font-extrabold transition ${
            mode === "private"
              ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
              : "text-slate-600 dark:text-slate-400"
          }`}
        >
          Private CTC → In-Hand &amp; Tax
        </button>
        <button
          type="button"
          onClick={() => setMode("govt")}
          className={`rounded-xl py-2.5 text-sm font-extrabold transition ${
            mode === "govt"
              ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
              : "text-slate-600 dark:text-slate-400"
          }`}
        >
          7th CPC Govt Job Salary
        </button>
      </div>

      {mode === "private" ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Annual CTC (₹)
              </label>
              <input
                type="number"
                step={50000}
                min={100000}
                value={ctc}
                onChange={(e) => setCtc(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-3 font-mono text-base font-bold text-slate-900 outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[600000, 1000000, 1200000, 1800000, 2500000].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setCtc(v)}
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1 font-mono text-[11px] font-semibold text-slate-600 hover:border-orange-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    ₹{v / 100000}L
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Old Regime Deductions (80C+HRA+80D)
              </label>
              <input
                type="number"
                step={25000}
                min={0}
                value={oldDeductions}
                onChange={(e) => setOldDeductions(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-3 font-mono text-base font-bold text-slate-900 outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="flex flex-col justify-end">
              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-[#FAF9F6] px-4 py-3 text-sm font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={includePf}
                  onChange={(e) => setIncludePf(e.target.checked)}
                  className="h-4 w-4 accent-orange-600"
                />
                <span>Include Standard EPF (₹1,800/mo)</span>
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-900 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              Winner: {privateResult.betterRegime} saves you {formatINR(privateResult.taxSaved)} /
              year in Income Tax!
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              {
                title: "New Tax Regime (FY 2026–27)",
                monthly: privateResult.inHandNewMonthly,
                tax: privateResult.newTax,
                badge: "Zero tax up to ₹12.75L gross",
                highlight: privateResult.newTax <= privateResult.oldTax,
              },
              {
                title: "Old Tax Regime (With Deductions)",
                monthly: privateResult.inHandOldMonthly,
                tax: privateResult.oldTax,
                badge: `Using ${formatINR(oldDeductions)} deductions`,
                highlight: privateResult.oldTax < privateResult.newTax,
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`rounded-2xl border p-5 ${
                  card.highlight
                    ? "border-orange-400 bg-orange-50/40 dark:border-orange-500/60 dark:bg-orange-950/20"
                    : "border-slate-200 bg-[#FAF9F6] dark:border-slate-800 dark:bg-slate-950/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-600 shadow-xs dark:bg-slate-800 dark:text-slate-300">
                    {card.badge}
                  </span>
                </div>
                <div className="mt-3 font-mono text-3xl font-extrabold text-slate-900 dark:text-white">
                  {formatINR(card.monthly)}
                  <span className="text-sm font-semibold text-slate-500"> / month</span>
                </div>
                <div className="mt-4 space-y-1.5 border-t border-slate-200/80 pt-3 font-mono text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                  <div className="flex justify-between">
                    <span>Annual Income Tax + Cess</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {formatINR(card.tax)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Employee EPF (Annual)</span>
                    <span>{formatINR(privateResult.employeePf)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Professional Tax (Est.)</span>
                    <span>{formatINR(privateResult.profTax)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                7th CPC Pay Level
              </label>
              <select
                value={cpcIndex}
                onChange={(e) => setCpcIndex(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-3 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                {CPC_LEVELS.map((item, idx) => (
                  <option key={item.level} value={idx}>
                    {item.level} — {formatINR(item.basic)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Current DA % ({daPercent}%)
              </label>
              <input
                type="number"
                min={30}
                max={100}
                value={daPercent}
                onChange={(e) => setDaPercent(Math.max(0, Number(e.target.value) || 55))}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-3 font-mono text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Posting City Tier (HRA)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "X", label: "X (30%)" },
                    { id: "Y", label: "Y (20%)" },
                    { id: "Z", label: "Z (10%)" },
                  ] as const
                ).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCityClass(c.id)}
                    className={`rounded-xl py-3 text-xs font-extrabold ${
                      cityClass === c.id
                        ? "bg-slate-900 text-white dark:bg-orange-600"
                        : "border border-slate-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-orange-200 bg-orange-50/60 p-5 sm:grid-cols-2 dark:border-orange-900/50 dark:bg-orange-950/20">
            <div>
              <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                <IndianRupee className="h-3.5 w-3.5" />
                Estimated Monthly In-Hand Salary
              </span>
              <div className="mt-1 font-mono text-3xl font-extrabold text-slate-900 dark:text-white">
                {formatINR(govtResult.inHandMonthly)}
                <span className="text-sm font-semibold text-slate-500"> / month</span>
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Gross Monthly: <strong className="font-mono">{formatINR(govtResult.grossMonthly)}</strong>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
                <span className="block font-sans text-[10px] text-slate-500">Basic Pay</span>
                <strong>{formatINR(govtResult.basic)}</strong>
              </div>
              <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
                <span className="block font-sans text-[10px] text-slate-500">DA ({daPercent}%)</span>
                <strong>{formatINR(govtResult.da)}</strong>
              </div>
              <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
                <span className="block font-sans text-[10px] text-slate-500">HRA + TA</span>
                <strong>{formatINR(govtResult.hra + govtResult.ta)}</strong>
              </div>
              <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
                <span className="block font-sans text-[10px] text-slate-500">NPS + Tax</span>
                <strong className="text-red-600">
                  -{formatINR(govtResult.npsDeduction + govtResult.cghs + govtResult.monthlyTax)}
                </strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
