"use client";

import React, { useMemo, useState } from "react";

interface UniversityFormula {
  id: string;
  name: string;
  scale: number;
  formulaText: string;
  compute: (cgpa: number) => number;
}

const UNIVERSITY_FORMULAS: UniversityFormula[] = [
  {
    id: "cbse",
    name: "CBSE / Delhi Univ (Old) / Standard (× 9.5)",
    scale: 10,
    formulaText: "Percentage = CGPA × 9.5",
    compute: (c) => c * 9.5,
  },
  {
    id: "du-new",
    name: "Delhi University (NEP / CBCS × 10)",
    scale: 10,
    formulaText: "Percentage = CGPA × 10",
    compute: (c) => c * 10,
  },
  {
    id: "vtu",
    name: "VTU / MAKAUT / RGPV ((CGPA − 0.75) × 10)",
    scale: 10,
    formulaText: "Percentage = (CGPA − 0.75) × 10",
    compute: (c) => (c - 0.75) * 10,
  },
  {
    id: "aktu",
    name: "AKTU / UPTU / Anna Univ / IITs (× 10)",
    scale: 10,
    formulaText: "Percentage = CGPA × 10",
    compute: (c) => c * 10,
  },
  {
    id: "mumbai",
    name: "Mumbai University (7.1 × CGPA + 11)",
    scale: 10,
    formulaText: "Percentage = (7.1 × CGPA) + 11",
    compute: (c) => 7.1 * c + 11,
  },
  {
    id: "sppu",
    name: "SPPU Pune University (CGPA × 8.9)",
    scale: 10,
    formulaText: "Percentage = CGPA × 8.9",
    compute: (c) => c * 8.9,
  },
  {
    id: "ktu",
    name: "KTU / GTU ((CGPA − 0.5) × 10)",
    scale: 10,
    formulaText: "Percentage = (CGPA − 0.5) × 10",
    compute: (c) => (c - 0.5) * 10,
  },
];

export function CgpaCalculatorTool() {
  const [cgpa, setCgpa] = useState(8.4);
  const [formulaId, setFormulaId] = useState("cbse");
  const [obtainedMarks, setObtainedMarks] = useState(438);
  const [maxMarks, setMaxMarks] = useState(500);

  const selected =
    UNIVERSITY_FORMULAS.find((f) => f.id === formulaId) || UNIVERSITY_FORMULAS[0];

  const cgpaPercent = useMemo(() => {
    const raw = selected.compute(Math.max(0, Math.min(10, cgpa)));
    return Math.max(0, Math.min(100, raw));
  }, [cgpa, selected]);

  const marksPercent = useMemo(() => {
    if (maxMarks <= 0) return 0;
    return Math.max(0, Math.min(100, (obtainedMarks / maxMarks) * 100));
  }, [obtainedMarks, maxMarks]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* CGPA to Percentage */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
          CGPA / SGPA to Percentage
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Required while filling SSC, UPSC, GATE, CAT, and IBPS education details.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Select Board / University Formula
            </label>
            <select
              value={formulaId}
              onChange={(e) => setFormulaId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-3 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {UNIVERSITY_FORMULAS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Enter CGPA (Out of 10)
            </label>
            <input
              type="number"
              min={0}
              max={10}
              step={0.05}
              value={cgpa}
              onChange={(e) => setCgpa(parseFloat(e.target.value) || 0)}
              className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-3 font-mono text-lg font-extrabold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-5 dark:border-orange-900/50 dark:bg-orange-950/30">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400">
              Equivalent Percentage
            </span>
            <div className="mt-1 font-mono text-4xl font-extrabold text-slate-900 dark:text-white">
              {cgpaPercent.toFixed(2)}%
            </div>
            <p className="mt-2 font-mono text-xs text-slate-600 dark:text-slate-400">
              Formula: {selected.formulaText}
            </p>
          </div>
        </div>
      </div>

      {/* Marks to Percentage */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
          Marks to Percentage Calculator
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Quick 10th, 12th &amp; Graduation aggregate marks percentage up to 2 decimal places.
        </p>

        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Marks Obtained
              </label>
              <input
                type="number"
                min={0}
                value={obtainedMarks}
                onChange={(e) => setObtainedMarks(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-3 font-mono text-lg font-extrabold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Total Max Marks
              </label>
              <input
                type="number"
                min={1}
                value={maxMarks}
                onChange={(e) => setMaxMarks(Math.max(1, Number(e.target.value) || 500))}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-3 font-mono text-lg font-extrabold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/30">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Aggregate Percentage
            </span>
            <div className="mt-1 font-mono text-4xl font-extrabold text-slate-900 dark:text-white">
              {marksPercent.toFixed(2)}%
            </div>
            <p className="mt-2 font-mono text-xs text-slate-600 dark:text-slate-400">
              Division:{" "}
              <strong>
                {marksPercent >= 75
                  ? "First Division with Distinction"
                  : marksPercent >= 60
                    ? "First Division"
                    : marksPercent >= 45
                      ? "Second Division"
                      : marksPercent >= 33
                        ? "Third Division / Pass"
                        : "Below Pass"}
              </strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
