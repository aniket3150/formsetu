"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  FileText,
  Upload,
  Download,
  Trash2,
  ArrowUp,
  ArrowDown,
  Layers,
  Scissors,
  ImagePlus,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  extractPdfPages,
  imagesToTargetKbPdf,
  inspectPdfPageCount,
  mergePdfFiles,
  type PdfOutputResult,
} from "@/lib/pdf-engine";

type PdfTab = "img2pdf" | "merge" | "split";

export function PdfStudio() {
  const [tab, setTab] = useState<PdfTab>("img2pdf");

  // Images -> Exact-KB PDF
  const [imgFiles, setImgFiles] = useState<File[]>([]);
  const [targetMaxKB, setTargetMaxKB] = useState(200);
  const [pageMode, setPageMode] = useState<"a4" | "fit">("a4");

  // Merge PDFs
  const [mergeFiles, setMergeFiles] = useState<File[]>([]);

  // Split PDF
  const [splitFile, setSplitFile] = useState<File | null>(null);
  const [splitPageCount, setSplitPageCount] = useState<number | null>(null);
  const [pageRange, setPageRange] = useState("1-2");

  // Output state
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<{ res: PdfOutputResult; filename: string } | null>(null);
  const lastUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (lastUrlRef.current) URL.revokeObjectURL(lastUrlRef.current);
    };
  }, []);

  const setNewOutput = (res: PdfOutputResult, filename: string) => {
    if (lastUrlRef.current) URL.revokeObjectURL(lastUrlRef.current);
    lastUrlRef.current = res.url;
    setOutput({ res, filename });
  };

  const handleMove = <T,>(arr: T[], idx: number, dir: -1 | 1): T[] => {
    const next = [...arr];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return next;
    [next[idx], next[target]] = [next[target], next[idx]];
    return next;
  };

  const handleRunImgToPdf = async () => {
    if (imgFiles.length === 0) return;
    setBusy(true);
    setError(null);
    try {
      const res = await imagesToTargetKbPdf(imgFiles, targetMaxKB, pageMode);
      setNewOutput(res, `formsetu-certificate-under-${targetMaxKB}kb.pdf`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not generate PDF.");
    } finally {
      setBusy(false);
    }
  };

  const handleRunMerge = async () => {
    if (mergeFiles.length < 2) {
      setError("Please upload at least 2 PDF files to merge.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await mergePdfFiles(mergeFiles);
      setNewOutput(res, `formsetu-merged-${res.pageCount}pages.pdf`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not merge PDFs.");
    } finally {
      setBusy(false);
    }
  };

  const handleSelectSplitFile = async (file: File) => {
    setSplitFile(file);
    setError(null);
    setOutput(null);
    try {
      const count = await inspectPdfPageCount(file);
      setSplitPageCount(count);
      setPageRange(count > 1 ? `1-${Math.min(2, count)}` : "1");
    } catch {
      setSplitPageCount(null);
      setError("Could not read this PDF. Check if it is password-locked.");
    }
  };

  const handleRunSplit = async () => {
    if (!splitFile) return;
    setBusy(true);
    setError(null);
    try {
      const res = await extractPdfPages(splitFile, pageRange);
      setNewOutput(res, `formsetu-extracted-${res.pageCount}pages.pdf`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not extract pages.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900">
      {/* Studio Tabs */}
      <div className="grid grid-cols-1 gap-2 border-b border-slate-200 p-4 sm:grid-cols-3 sm:p-5 dark:border-slate-800">
        {[
          {
            id: "img2pdf" as const,
            title: "Images → Exact-KB PDF",
            sub: "Certificates under 100 / 200 / 300 KB",
            icon: ImagePlus,
          },
          {
            id: "merge" as const,
            title: "Merge PDFs",
            sub: "Combine 10th, 12th & Degree PDFs",
            icon: Layers,
          },
          {
            id: "split" as const,
            title: "Split / Extract Pages",
            sub: "Pick exact pages (e.g. 1-2, 4)",
            icon: Scissors,
          },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setError(null);
                setOutput(null);
              }}
              className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                active
                  ? "border-orange-500 bg-orange-50/70 dark:border-orange-500/70 dark:bg-orange-500/10"
                  : "border-slate-200 bg-[#FAF9F6] hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/40"
              }`}
            >
              <div
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  active
                    ? "bg-orange-600 text-white"
                    : "bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {item.title}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{item.sub}</div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="p-5 sm:p-6">
        {/* TAB 1: IMAGES TO EXACT-KB PDF */}
        {tab === "img2pdf" ? (
          <div className="space-y-5">
            <div className="flex flex-col gap-4 rounded-2xl border-2 border-dashed border-slate-300 bg-[#FAF9F6] p-6 text-center dark:border-slate-700 dark:bg-slate-950/40">
              <div>
                <p className="text-base font-extrabold text-slate-900 dark:text-white">
                  Upload Marksheet, Aadhaar, Caste or Domicile Photos
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Select 1 or more JPG/PNG images — we automatically scale &amp; compress into a
                  clean A4 PDF under your chosen exam portal limit.
                </p>
              </div>
              <div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-orange-700">
                  <Upload className="h-4 w-4" />
                  Choose Certificate Images
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      if (files.length) setImgFiles((prev) => [...prev, ...files]);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
            </div>

            {imgFiles.length > 0 ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-400">
                  <span>Selected Pages ({imgFiles.length})</span>
                  <button
                    type="button"
                    onClick={() => setImgFiles([])}
                    className="text-red-600 hover:underline"
                  >
                    Clear All
                  </button>
                </div>
                {imgFiles.map((file, idx) => (
                  <div
                    key={`${file.name}-${idx}`}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 font-mono text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {idx + 1}
                      </span>
                      <span className="truncate font-semibold text-slate-800 dark:text-slate-200">
                        {file.name}
                      </span>
                      <span className="shrink-0 font-mono text-xs text-slate-400">
                        {(file.size / 1024).toFixed(0)} KB
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setImgFiles((prev) => handleMove(prev, idx, -1))}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                        aria-label="Move up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setImgFiles((prev) => handleMove(prev, idx, 1))}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                        aria-label="Move down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setImgFiles((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/50"
                        aria-label="Remove"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            {/* Target KB Quick Presets */}
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-[#FAF9F6] p-4 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-950/40">
              <div>
                <label className="mb-2 block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Target Portal PDF Size Limit
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { kb: 100, label: "100 KB (BPSC)" },
                    { kb: 200, label: "200 KB" },
                    { kb: 300, label: "300 KB (NTA/UPSC/NSDL)" },
                    { kb: 500, label: "500 KB (RRB)" },
                    { kb: 1000, label: "1 MB" },
                  ].map((opt) => (
                    <button
                      key={opt.kb}
                      type="button"
                      onClick={() => setTargetMaxKB(opt.kb)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                        targetMaxKB === opt.kb
                          ? "bg-slate-900 text-white dark:bg-orange-600"
                          : "border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="mb-2 block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Page Layout
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPageMode("a4")}
                    className={`rounded-xl py-2 text-xs font-bold ${
                      pageMode === "a4"
                        ? "bg-slate-900 text-white dark:bg-orange-600"
                        : "border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    }`}
                  >
                    Standard A4 Page
                  </button>
                  <button
                    type="button"
                    onClick={() => setPageMode("fit")}
                    className={`rounded-xl py-2 text-xs font-bold ${
                      pageMode === "fit"
                        ? "bg-slate-900 text-white dark:bg-orange-600"
                        : "border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    }`}
                  >
                    Fit to Image
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={busy || imgFiles.length === 0}
              onClick={handleRunImgToPdf}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-orange-600 dark:hover:bg-orange-500"
            >
              <FileText className="h-4 w-4" />
              {busy ? "Building Compressed PDF..." : `Create PDF Under ${targetMaxKB} KB`}
            </button>
          </div>
        ) : null}

        {/* TAB 2: MERGE PDFS */}
        {tab === "merge" ? (
          <div className="space-y-5">
            <div className="flex flex-col gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-[#FAF9F6] p-6 text-center dark:border-slate-700 dark:bg-slate-950/40">
              <p className="text-base font-extrabold text-slate-900 dark:text-white">
                Combine Multiple PDFs Into One Document
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Perfect for merging 10th + 12th + Graduation + Category certificates for counselling
                or job verification.
              </p>
              <div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-orange-700">
                  <Upload className="h-4 w-4" />
                  Select PDF Files
                  <input
                    type="file"
                    accept="application/pdf"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      if (files.length) setMergeFiles((prev) => [...prev, ...files]);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
            </div>

            {mergeFiles.length > 0 ? (
              <div className="space-y-2">
                {mergeFiles.map((file, idx) => (
                  <div
                    key={`${file.name}-${idx}`}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-orange-100 font-mono text-xs font-bold text-orange-700 dark:bg-orange-500/20 dark:text-orange-300">
                        {idx + 1}
                      </span>
                      <span className="truncate font-semibold text-slate-800 dark:text-slate-200">
                        {file.name}
                      </span>
                      <span className="shrink-0 font-mono text-xs text-slate-400">
                        {(file.size / 1024).toFixed(0)} KB
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setMergeFiles((prev) => handleMove(prev, idx, -1))}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setMergeFiles((prev) => handleMove(prev, idx, 1))}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setMergeFiles((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            <button
              type="button"
              disabled={busy || mergeFiles.length < 2}
              onClick={handleRunMerge}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-orange-600 dark:hover:bg-orange-500"
            >
              <Layers className="h-4 w-4" />
              {busy ? "Merging PDFs..." : `Merge ${mergeFiles.length} PDF Files`}
            </button>
          </div>
        ) : null}

        {/* TAB 3: SPLIT / EXTRACT PAGES */}
        {tab === "split" ? (
          <div className="space-y-5">
            <div className="flex flex-col gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-[#FAF9F6] p-6 text-center dark:border-slate-700 dark:bg-slate-950/40">
              <p className="text-base font-extrabold text-slate-900 dark:text-white">
                {splitFile ? splitFile.name : "Upload a PDF to Extract Specific Pages"}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {splitPageCount
                  ? `Detected ${splitPageCount} total pages (${(splitFile!.size / 1024).toFixed(0)} KB)`
                  : "Pull out only your admit card page or 1-page marksheet from a large PDF."}
              </p>
              <div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-orange-700">
                  <Upload className="h-4 w-4" />
                  {splitFile ? "Choose Different PDF" : "Select PDF File"}
                  <input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleSelectSplitFile(f);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
            </div>

            {splitFile && splitPageCount ? (
              <div className="rounded-2xl border border-slate-200 bg-[#FAF9F6] p-4 dark:border-slate-800 dark:bg-slate-950/40">
                <label className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Pages to Extract (1 to {splitPageCount}) — e.g., <span className="font-mono">1-2, 4</span>
                </label>
                <input
                  type="text"
                  value={pageRange}
                  onChange={(e) => setPageRange(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-sm font-bold text-slate-900 outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
            ) : null}

            <button
              type="button"
              disabled={busy || !splitFile}
              onClick={handleRunSplit}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-orange-600 dark:hover:bg-orange-500"
            >
              <Scissors className="h-4 w-4" />
              {busy ? "Extracting Pages..." : "Extract Selected Pages"}
            </button>
          </div>
        ) : null}

        {error ? (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300">
            {error}
          </div>
        ) : null}

        {output ? (
          <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:flex-row sm:items-center dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                  PDF Ready — {output.res.kb} KB ({output.res.pageCount}{" "}
                  {output.res.pageCount === 1 ? "page" : "pages"})
                </div>
                <div className="font-mono text-xs text-slate-600 dark:text-slate-400">
                  {output.filename}
                </div>
              </div>
            </div>
            <a
              href={output.res.url}
              download={output.filename}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-emerald-700"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
          </div>
        ) : null}

        <div className="mt-5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span>
            100% Browser-Side PDF Processing — Aadhaar, PAN &amp; Marksheets never touch any server.
          </span>
        </div>
      </div>
    </div>
  );
}
