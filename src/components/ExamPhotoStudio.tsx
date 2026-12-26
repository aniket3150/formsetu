"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Upload,
  Download,
  RotateCw,
  FlipHorizontal2,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  SlidersHorizontal,
  Eye,
  RefreshCw,
  Search,
  ShieldCheck,
  Wand2,
  Calendar,
  Share2,
  Maximize2,
  FileImage,
  PenTool,
} from "lucide-react";
import { EXAM_SPECS, type DocumentPreset, type ExamSpec } from "@/data/exam-presets";
import {
  DEFAULT_TRANSFORM,
  generateSampleFile,
  processImageForExam,
  type ImageTransform,
  type InkMode,
  type NameDateOptions,
  type OutputFormat,
  type ProcessedImageResult,
  type SignatureCleanOptions,
} from "@/lib/image-engine";

export type StudioMode = "exam" | "universal" | "signature" | "namedate";

interface ExamPhotoStudioProps {
  initialExamSlug?: string;
  mode?: StudioMode;
  compactHeader?: boolean;
}

function getTodayDDMMYYYY(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

export function ExamPhotoStudio({
  initialExamSlug,
  mode = "exam",
  compactHeader = false,
}: ExamPhotoStudioProps) {
  const initialExam: ExamSpec = useMemo(() => {
    if (initialExamSlug) {
      const found = EXAM_SPECS.find((e) => e.slug === initialExamSlug);
      if (found) return found;
    }
    if (mode === "namedate") {
      return EXAM_SPECS.find((e) => e.slug === "upsc-photo-signature-resizer") || EXAM_SPECS[0];
    }
    return EXAM_SPECS[0];
  }, [initialExamSlug, mode]);

  const initialPreset: DocumentPreset = useMemo(() => {
    if (mode === "signature") {
      return (
        initialExam.presets.find((p) => p.kind === "signature") || initialExam.presets[0]
      );
    }
    if (mode === "namedate") {
      return (
        initialExam.presets.find((p) => p.kind === "photo") || initialExam.presets[0]
      );
    }
    return initialExam.presets[0];
  }, [initialExam, mode]);

  const [selectedExam, setSelectedExam] = useState<ExamSpec>(initialExam);
  const [selectedPreset, setSelectedPreset] = useState<DocumentPreset>(initialPreset);
  const [presetQuery, setPresetQuery] = useState("");
  const [showExamPicker, setShowExamPicker] = useState(false);

  // Target parameters (initialized from active preset, fully customizable!)
  const [widthPx, setWidthPx] = useState(initialPreset.widthPx);
  const [heightPx, setHeightPx] = useState(initialPreset.heightPx);
  const [minKB, setMinKB] = useState(initialPreset.minKB);
  const [maxKB, setMaxKB] = useState(initialPreset.maxKB);
  const [dpi, setDpi] = useState(initialPreset.dpi);
  const [format, setFormat] = useState<OutputFormat>(initialPreset.format);
  const [enforceMinKB, setEnforceMinKB] = useState(true);

  // Interactive visual controls
  const [transform, setTransform] = useState<ImageTransform>(DEFAULT_TRANSFORM);
  const [showFaceGuide, setShowFaceGuide] = useState(Boolean(initialPreset.showFaceGuide));
  const [showOriginalCompare, setShowOriginalCompare] = useState(false);

  // Signature cleaner
  const [signatureClean, setSignatureClean] = useState<SignatureCleanOptions>({
    enabled: mode === "signature" ? true : Boolean(initialPreset.suggestSignatureClean),
    strength: 62,
    inkMode: "black",
  });

  // Name & Date of Photo (DOP)
  const [nameDate, setNameDate] = useState<NameDateOptions>({
    enabled: mode === "namedate" ? true : Boolean(initialPreset.suggestNameDate),
    name: mode === "namedate" ? "RAHUL KUMAR" : "",
    date: getTodayDDMMYYYY(),
    uppercase: true,
  });

  // Active control tab for crisp clutter-free UX
  const [activeTab, setActiveTab] = useState<"specs" | "signature" | "namedate" | "adjust">(
    mode === "signature" ? "signature" : mode === "namedate" ? "namedate" : "specs"
  );

  // Loaded source image state
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string | null>(null);
  const [sourceImage, setSourceImage] = useState<HTMLImageElement | null>(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  // Output state
  const [result, setResult] = useState<ProcessedImageResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  // Drag-to-pan refs
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const panStartRef = useRef<{
    clientX: number;
    clientY: number;
    startOffsetX: number;
    startOffsetY: number;
  } | null>(null);
  const previewBoxRef = useRef<HTMLDivElement | null>(null);
  const lastResultUrlRef = useRef<string | null>(null);
  const lastSourceUrlRef = useRef<string | null>(null);

  // Apply a preset cleanly
  const applyPreset = useCallback((preset: DocumentPreset, exam?: ExamSpec) => {
    if (exam) setSelectedExam(exam);
    setSelectedPreset(preset);
    setWidthPx(preset.widthPx);
    setHeightPx(preset.heightPx);
    setMinKB(preset.minKB);
    setMaxKB(preset.maxKB);
    setDpi(preset.dpi);
    setFormat(preset.format);
    setShowFaceGuide(Boolean(preset.showFaceGuide));
    setSignatureClean((prev) => ({
      ...prev,
      enabled: Boolean(preset.suggestSignatureClean),
    }));
    setNameDate((prev) => ({
      ...prev,
      enabled: Boolean(preset.suggestNameDate),
    }));
    setTransform(DEFAULT_TRANSFORM);
    setShowExamPicker(false);
  }, []);

  // Load any File into an HTMLImageElement locally
  const handleFileLoad = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Please choose an image file (JPG, PNG, or WebP).");
      return;
    }
    setErrorMsg(null);
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      if (lastSourceUrlRef.current) {
        URL.revokeObjectURL(lastSourceUrlRef.current);
      }
      lastSourceUrlRef.current = objectUrl;
      setSourceFile(file);
      setSourceUrl(objectUrl);
      setSourceImage(img);
      setTransform(DEFAULT_TRANSFORM);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      setErrorMsg("Could not read this image. Try a standard JPG or PNG photo.");
    };
    img.src = objectUrl;
  }, []);

  // Paste from clipboard (Ctrl+V) support — cyber cafes love this!
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith("image/")) {
          const blob = items[i].getAsFile();
          if (blob) {
            handleFileLoad(blob);
            break;
          }
        }
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [handleFileLoad]);

  // Cleanup URLs on unmount
  useEffect(() => {
    return () => {
      if (lastResultUrlRef.current) URL.revokeObjectURL(lastResultUrlRef.current);
      if (lastSourceUrlRef.current) URL.revokeObjectURL(lastSourceUrlRef.current);
    };
  }, []);

  // Live debounced processing whenever source image or parameters change
  useEffect(() => {
    if (!sourceImage) return;
    let cancelled = false;
    setIsProcessing(true);

    const timer = window.setTimeout(async () => {
      try {
        const processed = await processImageForExam(sourceImage, {
          targetWidth: widthPx,
          targetHeight: heightPx,
          minKB,
          maxKB,
          dpi,
          format,
          backgroundColor: "#FFFFFF",
          transform,
          nameDate,
          signatureClean,
          enforceMinKB,
        });
        if (cancelled) {
          URL.revokeObjectURL(processed.url);
          return;
        }
        if (lastResultUrlRef.current) {
          URL.revokeObjectURL(lastResultUrlRef.current);
        }
        lastResultUrlRef.current = processed.url;
        setResult(processed);
        setErrorMsg(null);
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : "Processing failed");
        }
      } finally {
        if (!cancelled) setIsProcessing(false);
      }
    }, 90);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    sourceImage,
    widthPx,
    heightPx,
    minKB,
    maxKB,
    dpi,
    format,
    transform,
    nameDate,
    signatureClean,
    enforceMinKB,
  ]);

  // Sample demo image loader
  const handleLoadSample = async (kind: "photo" | "signature") => {
    try {
      const sample = await generateSampleFile(kind);
      if (kind === "signature" && selectedPreset.kind !== "signature") {
        const sigPreset = selectedExam.presets.find((p) => p.kind === "signature");
        if (sigPreset) applyPreset(sigPreset);
      } else if (kind === "photo" && selectedPreset.kind === "signature") {
        const photoPreset = selectedExam.presets.find((p) => p.kind === "photo");
        if (photoPreset) applyPreset(photoPreset);
      }
      handleFileLoad(sample);
    } catch {
      setErrorMsg("Could not generate sample image.");
    }
  };

  // Drag-to-pan pointer handlers on preview frame
  const onPointerDownPreview = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!sourceImage) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    panStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      startOffsetX: transform.offsetX,
      startOffsetY: transform.offsetY,
    };
  };

  const onPointerMovePreview = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!panStartRef.current || !previewBoxRef.current) return;
    const rect = previewBoxRef.current.getBoundingClientRect();
    const dx = (e.clientX - panStartRef.current.clientX) / Math.max(120, rect.width);
    const dy = (e.clientY - panStartRef.current.clientY) / Math.max(120, rect.height);
    setTransform((prev) => ({
      ...prev,
      offsetX: Math.max(-1, Math.min(1, panStartRef.current!.startOffsetX + dx * 1.4)),
      offsetY: Math.max(-1, Math.min(1, panStartRef.current!.startOffsetY + dy * 1.4)),
    }));
  };

  const onPointerUpPreview = () => {
    panStartRef.current = null;
  };

  // Clean portal-safe filename (no spaces, brackets, or special chars!)
  const downloadFilename = useMemo(() => {
    const ext = format === "image/png" ? "png" : format === "image/webp" ? "webp" : "jpg";
    const slugPart = selectedPreset.id.replace(/[^a-z0-9-]/gi, "");
    const kbPart = result ? `${Math.round(result.kb)}kb` : `${maxKB}kb`;
    return `${slugPart}_${widthPx}x${heightPx}_${kbPart}.${ext}`;
  }, [format, selectedPreset.id, result, maxKB, widthPx, heightPx]);

  const handleDownload = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.url;
    a.download = downloadFilename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setDownloadedNotice(true);
    window.setTimeout(() => setDownloadedNotice(false), 3000);
  };

  const handleShare = async () => {
    if (!result || !navigator.share) return;
    try {
      const file = new File([result.blob], downloadFilename, { type: result.format });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `FormSetu — ${selectedPreset.label}`,
          files: [file],
        });
      }
    } catch {
      // user cancelled share
    }
  };

  const filteredExams = useMemo(() => {
    const q = presetQuery.trim().toLowerCase();
    if (!q) return EXAM_SPECS;
    return EXAM_SPECS.filter(
      (e) =>
        e.shortName.toLowerCase().includes(q) ||
        e.fullName.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.authority.toLowerCase().includes(q)
    );
  }, [presetQuery]);

  const originalKB = sourceFile ? Number((sourceFile.size / 1024).toFixed(1)) : null;
  const allChecksPassed = Boolean(
    result && result.passedMinKB && result.passedMaxKB && result.passedDimensions
  );

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-none">
      {/* Top Studio Bar: Exam & Document Preset Selector */}
      <div className="border-b border-slate-200/80 px-4 py-4 sm:px-6 dark:border-slate-800">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Active Exam Selector */}
          <div className="relative flex flex-wrap items-center gap-2">
            {!compactHeader ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowExamPicker((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-900 transition hover:border-orange-400 hover:bg-orange-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-orange-500"
                >
                  <Search className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                  <span>{selectedExam.shortName}</span>
                  <span className="rounded-md bg-orange-100 px-1.5 py-0.5 text-[11px] font-semibold text-orange-700 dark:bg-orange-500/20 dark:text-orange-300">
                    Switch Exam
                  </span>
                </button>

                {showExamPicker ? (
                  <div className="absolute left-0 top-full z-40 mt-2 w-80 max-w-[90vw] rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
                    <div className="relative mb-2">
                      <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={presetQuery}
                        onChange={(e) => setPresetQuery(e.target.value)}
                        placeholder="Search SSC, PAN, UPSC, NEET, IBPS..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        autoFocus
                      />
                    </div>
                    <div className="max-h-64 space-y-1 overflow-y-auto pr-1">
                      {filteredExams.map((exam) => (
                        <button
                          key={exam.slug}
                          type="button"
                          onClick={() => applyPreset(exam.presets[0], exam)}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${
                            exam.slug === selectedExam.slug
                              ? "bg-orange-50 font-bold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300"
                              : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                          }`}
                        >
                          <span className="truncate">{exam.shortName}</span>
                          <span className="ml-2 shrink-0 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {exam.badgeText}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Sub-Preset Pills (Photo / Signature / Postcard / Thumb / Declaration) */}
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Document presets">
              {selectedExam.presets.map((preset) => {
                const isSelected = preset.id === selectedPreset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => applyPreset(preset)}
                    className={`rounded-xl px-3 py-2 text-xs font-bold transition sm:text-sm ${
                      isSelected
                        ? "bg-slate-900 text-white shadow-sm dark:bg-orange-600"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-orange-300 hover:text-orange-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-orange-500"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Spec Readout Pill */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-600 dark:text-slate-300">
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-semibold dark:bg-slate-800">
              {widthPx}×{heightPx} px
            </span>
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-semibold dark:bg-slate-800">
              {minKB > 0 ? `${minKB}–${maxKB} KB` : `≤ ${maxKB} KB`}
            </span>
            <span className="rounded-lg bg-orange-50 px-2.5 py-1 font-semibold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
              {dpi} DPI
            </span>
          </div>
        </div>
      </div>

      {/* Main Two-Column Studio Workspace */}
      <div className="grid grid-cols-1 divide-y divide-slate-200/80 lg:grid-cols-12 lg:divide-x lg:divide-y-0 dark:divide-slate-800">
        {/* LEFT COLUMN (7 cols): Upload Dropzone + Live Interactive Cropper & Output Preview */}
        <div className="p-4 sm:p-6 lg:col-span-7">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/bmp"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFileLoad(f);
              e.target.value = "";
            }}
          />

          {!sourceImage ? (
            /* Empty Upload Dropzone */
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingFile(true);
              }}
              onDragLeave={() => setIsDraggingFile(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingFile(false);
                const f = e.dataTransfer.files?.[0];
                if (f) handleFileLoad(f);
              }}
              className={`flex min-h-[360px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition ${
                isDraggingFile
                  ? "border-orange-500 bg-orange-50/70 dark:bg-orange-500/10"
                  : "border-slate-300 bg-[#FAF9F6] hover:border-orange-400 dark:border-slate-700 dark:bg-slate-950/50"
              }`}
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 shadow-inner dark:bg-orange-500/15 dark:text-orange-400">
                <Upload className="h-8 w-8" />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Upload Photo or Signature
              </h2>
              <p className="mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-400">
                Drag &amp; drop, browse gallery, or press{" "}
                <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-800">
                  Ctrl+V
                </kbd>{" "}
                to paste. Instant <strong className="text-slate-900 dark:text-white">on-device</strong>{" "}
                processing — zero upload to any server.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-orange-600/20 transition hover:bg-orange-700 active:scale-[0.98]"
                >
                  <Upload className="h-4 w-4" />
                  Select Image from Device
                </button>
              </div>

              {/* 1-Click Demo Samples so anyone can try instantly */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Or test immediately:
                </span>
                <button
                  type="button"
                  onClick={() => handleLoadSample("photo")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-orange-300 hover:text-orange-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <FileImage className="h-3.5 w-3.5 text-orange-500" />
                  Try Demo Passport Photo
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadSample("signature")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-orange-300 hover:text-orange-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <PenTool className="h-3.5 w-3.5 text-orange-500" />
                  Try Demo Shadowed Signature
                </button>
              </div>
            </div>
          ) : (
            /* Live Interactive Preview + Drag-to-Pan Frame */
            <div className="flex flex-col gap-4">
              {/* Top Toolbar over Preview */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-orange-400 hover:text-orange-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Change Image
                  </button>
                  <button
                    type="button"
                    onClick={() => setTransform(DEFAULT_TRANSFORM)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Reset Crop
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowFaceGuide((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      showFaceGuide
                        ? "bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-300"
                        : "border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    80% Face Guide
                  </button>
                  <button
                    type="button"
                    onMouseDown={() => setShowOriginalCompare(true)}
                    onMouseUp={() => setShowOriginalCompare(false)}
                    onMouseLeave={() => setShowOriginalCompare(false)}
                    onClick={() => setShowOriginalCompare((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      showOriginalCompare
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                        : "border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {showOriginalCompare ? "Showing Original" : "Compare Original"}
                  </button>
                </div>
              </div>

              {/* Interactive Canvas Display Container */}
              <div className="bg-checkerboard relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 p-5 sm:min-h-[340px] dark:border-slate-700">
                <div
                  ref={previewBoxRef}
                  onPointerDown={onPointerDownPreview}
                  onPointerMove={onPointerMovePreview}
                  onPointerUp={onPointerUpPreview}
                  onPointerCancel={onPointerUpPreview}
                  style={{
                    aspectRatio: `${widthPx} / ${heightPx}`,
                    maxHeight: "300px",
                    maxWidth: "100%",
                  }}
                  className="relative cursor-grab overflow-hidden rounded-md bg-white shadow-xl ring-2 ring-slate-900/20 active:cursor-grabbing dark:ring-white/25"
                  title="Drag to reposition your photo inside the exam frame"
                >
                  {showOriginalCompare && sourceUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={sourceUrl}
                      alt="Original uploaded preview"
                      draggable={false}
                      className="h-full w-full select-none object-contain"
                    />
                  ) : result?.url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={result.url}
                      alt="Portal-ready processed output preview"
                      draggable={false}
                      className="h-full w-full select-none object-contain"
                    />
                  ) : null}

                  {/* Official 80% Face & Eye-Line Alignment SVG Guide Overlay */}
                  {showFaceGuide && !showOriginalCompare ? (
                    <svg
                      viewBox="0 0 200 240"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <ellipse
                        cx="100"
                        cy="98"
                        rx="54"
                        ry="72"
                        fill="none"
                        stroke="#EA580C"
                        strokeWidth="2"
                        strokeDasharray="6 4"
                      />
                      <line
                        x1="28"
                        y1="92"
                        x2="172"
                        y2="92"
                        stroke="#059669"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      <path
                        d="M22 238 C32 182, 168 182, 178 238"
                        fill="none"
                        stroke="#EA580C"
                        strokeWidth="1.8"
                        strokeDasharray="5 4"
                      />
                    </svg>
                  ) : null}

                  {isProcessing ? (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-900/20 backdrop-blur-[1px]">
                      <span className="rounded-full bg-slate-900/90 px-3 py-1 text-xs font-bold text-white">
                        Optimizing...
                      </span>
                    </div>
                  ) : null}
                </div>

                <div className="pointer-events-none absolute bottom-2.5 left-3 rounded-md bg-slate-900/75 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                  {showOriginalCompare
                    ? `Original (${originalKB ?? "?"} KB)`
                    : "Drag inside frame to adjust position"}
                </div>
              </div>

              {/* Quick Pan/Zoom/Rotate Strip right below preview */}
              <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-3.5 sm:grid-cols-12 sm:items-center dark:border-slate-800 dark:bg-slate-950/50">
                <div className="sm:col-span-7">
                  <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <span>Zoom Crop</span>
                    <span className="font-mono">{transform.zoom.toFixed(2)}×</span>
                  </div>
                  <input
                    type="range"
                    min={0.75}
                    max={3.2}
                    step={0.05}
                    value={transform.zoom}
                    onChange={(e) =>
                      setTransform((prev) => ({ ...prev, zoom: parseFloat(e.target.value) }))
                    }
                    className="w-full"
                    aria-label="Zoom image"
                  />
                </div>
                <div className="flex items-center justify-end gap-2 sm:col-span-5">
                  <button
                    type="button"
                    onClick={() =>
                      setTransform((prev) => ({
                        ...prev,
                        rotationDeg: (prev.rotationDeg + 90) % 360,
                      }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-orange-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                    Rotate 90°
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setTransform((prev) => ({ ...prev, flipX: !prev.flipX }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-orange-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <FlipHorizontal2 className="h-3.5 w-3.5" />
                    Flip
                  </button>
                </div>
              </div>

              {/* LIVE PORTAL COMPLIANCE VERIFICATION BANNER + DOWNLOAD CTA */}
              {result ? (
                <div
                  className={`rounded-2xl border p-4 ${
                    allChecksPassed
                      ? "border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/70 dark:bg-emerald-950/30"
                      : "border-amber-200 bg-amber-50/70 dark:border-amber-900/70 dark:bg-amber-950/30"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {allChecksPassed ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                      )}
                      <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                        {allChecksPassed
                          ? "Portal Ready — All Checks Passed!"
                          : "Ready — Review Spec Warning"}
                      </span>
                    </div>
                    {originalKB ? (
                      <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200">
                        {originalKB} KB → {result.kb} KB
                      </span>
                    ) : null}
                  </div>

                  {/* 4 Verified Compliance Pills */}
                  <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs sm:grid-cols-4">
                    <div className="rounded-xl bg-white/90 px-2.5 py-2 dark:bg-slate-900/80">
                      <span className="block text-[10px] font-sans uppercase text-slate-500">
                        Output Size
                      </span>
                      <span
                        className={`font-bold ${
                          result.passedMinKB && result.passedMaxKB
                            ? "text-emerald-700 dark:text-emerald-400"
                            : "text-amber-700 dark:text-amber-400"
                        }`}
                      >
                        {result.kb} KB {result.passedMinKB && result.passedMaxKB ? "✓" : "!"}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/90 px-2.5 py-2 dark:bg-slate-900/80">
                      <span className="block text-[10px] font-sans uppercase text-slate-500">
                        Dimensions
                      </span>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        {result.width}×{result.height} ✓
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/90 px-2.5 py-2 dark:bg-slate-900/80">
                      <span className="block text-[10px] font-sans uppercase text-slate-500">
                        JFIF DPI
                      </span>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        {result.verifiedDpi ?? result.dpi} DPI ✓
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/90 px-2.5 py-2 dark:bg-slate-900/80">
                      <span className="block text-[10px] font-sans uppercase text-slate-500">
                        Format
                      </span>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        {format.split("/")[1].toUpperCase()} ✓
                      </span>
                    </div>
                  </div>

                  {/* Primary Download + Mobile Share CTA */}
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <button
                      type="button"
                      onClick={handleDownload}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-[0.99]"
                    >
                      <Download className="h-4 w-4" />
                      {downloadedNotice
                        ? "Downloaded! Ready to Upload"
                        : `Download ${downloadFilename}`}
                    </button>
                    {typeof navigator !== "undefined" && "share" in navigator ? (
                      <button
                        type="button"
                        onClick={handleShare}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      >
                        <Share2 className="h-4 w-4" />
                        Share
                      </button>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          )}

          {errorMsg ? (
            <div className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300">
              {errorMsg}
            </div>
          ) : null}
        </div>

        {/* RIGHT COLUMN (5 cols): Precision Settings Tabs (Specs / Signature Cleaner / Name & Date / Fine Tune) */}
        <div className="flex flex-col bg-[#FAF9F6]/60 p-4 sm:p-6 lg:col-span-5 dark:bg-slate-950/30">
          {/* Tab Switcher */}
          <div className="grid grid-cols-4 gap-1 rounded-xl bg-slate-200/70 p-1 dark:bg-slate-800/90">
            {[
              { id: "specs" as const, label: "Size & DPI", icon: SlidersHorizontal },
              { id: "signature" as const, label: "Sign Clean", icon: Wand2 },
              { id: "namedate" as const, label: "Name/DOP", icon: Calendar },
              { id: "adjust" as const, label: "Tune", icon: Sparkles },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-bold transition ${
                    active
                      ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex-1 space-y-4">
            {activeTab === "specs" ? (
              <>
                <div className="rounded-xl border border-orange-200/70 bg-orange-50/70 p-3 text-xs leading-relaxed text-orange-950 dark:border-orange-900/50 dark:bg-orange-950/30 dark:text-orange-200">
                  <strong className="font-bold">Official Tip:</strong> {selectedPreset.note}
                </div>

                {/* Dimensions */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Width (px)
                    </label>
                    <input
                      type="number"
                      min={50}
                      max={3000}
                      value={widthPx}
                      onChange={(e) => setWidthPx(Math.max(50, Number(e.target.value) || 200))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm font-semibold text-slate-900 outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Height (px)
                    </label>
                    <input
                      type="number"
                      min={50}
                      max={3000}
                      value={heightPx}
                      onChange={(e) => setHeightPx(Math.max(50, Number(e.target.value) || 200))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm font-semibold text-slate-900 outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                {/* Exact Min & Max KB */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Min Size (KB)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={5000}
                      value={minKB}
                      onChange={(e) => setMinKB(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm font-semibold text-slate-900 outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Max Size (KB)
                    </label>
                    <input
                      type="number"
                      min={5}
                      max={5000}
                      value={maxKB}
                      onChange={(e) => setMaxKB(Math.max(5, Number(e.target.value) || 50))}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm font-semibold text-slate-900 outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                {/* Real JFIF DPI Selector */}
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Embedded JPEG DPI Metadata (Real JFIF Patch)
                  </label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {[100, 150, 200, 300, 600].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setDpi(val)}
                        className={`rounded-xl py-2 font-mono text-xs font-bold transition ${
                          dpi === val
                            ? "bg-slate-900 text-white dark:bg-orange-600"
                            : "border border-slate-200 bg-white text-slate-700 hover:border-orange-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                        }`}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Format + Guarantee Min-KB Toggle */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Output Format
                    </label>
                    <select
                      value={format}
                      onChange={(e) => setFormat(e.target.value as OutputFormat)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    >
                      <option value="image/jpeg">JPEG (.jpg) — Portals</option>
                      <option value="image/png">PNG (.png)</option>
                      <option value="image/webp">WebP (.webp)</option>
                    </select>
                  </div>
                  <div className="flex flex-col justify-end">
                    <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                      <input
                        type="checkbox"
                        checked={enforceMinKB}
                        onChange={(e) => setEnforceMinKB(e.target.checked)}
                        className="h-4 w-4 rounded accent-orange-600"
                      />
                      <span>Guarantee Min KB</span>
                    </label>
                  </div>
                </div>
              </>
            ) : null}

            {activeTab === "signature" ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      Pure White Paper Cleaner
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Removes grey phone shadows &amp; notebook lines instantly
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={signatureClean.enabled}
                    onChange={(e) =>
                      setSignatureClean((prev) => ({ ...prev, enabled: e.target.checked }))
                    }
                    className="h-5 w-5 cursor-pointer accent-orange-600"
                    aria-label="Enable pure white paper cleaner"
                  />
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                    <span>Background Whitening Strength</span>
                    <span className="font-mono">{signatureClean.strength}%</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={92}
                    value={signatureClean.strength}
                    disabled={!signatureClean.enabled}
                    onChange={(e) =>
                      setSignatureClean((prev) => ({
                        ...prev,
                        enabled: true,
                        strength: Number(e.target.value),
                      }))
                    }
                    className="w-full disabled:opacity-50"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                    <span>Gentle</span>
                    <span>Balanced (Recommended)</span>
                    <span>Strong</span>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Ink Enhancement Mode
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: "black", label: "Deep Black" },
                        { id: "blue", label: "Royal Blue" },
                        { id: "original", label: "Original Ink" },
                      ] as Array<{ id: InkMode; label: string }>
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setSignatureClean((prev) => ({
                            ...prev,
                            enabled: true,
                            inkMode: opt.id,
                          }))
                        }
                        className={`rounded-xl py-2 text-xs font-bold transition ${
                          signatureClean.inkMode === opt.id
                            ? "bg-slate-900 text-white dark:bg-orange-600"
                            : "border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {activeTab === "namedate" ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      Add Name &amp; Date Strip (DOP)
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Official white bottom label for UPSC, NEET UG &amp; SSC
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={nameDate.enabled}
                    onChange={(e) =>
                      setNameDate((prev) => ({ ...prev, enabled: e.target.checked }))
                    }
                    className="h-5 w-5 cursor-pointer accent-orange-600"
                    aria-label="Enable name and date strip"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Candidate Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. AMAN KUMAR SHARMA"
                    value={nameDate.name}
                    onChange={(e) =>
                      setNameDate((prev) => ({
                        ...prev,
                        enabled: true,
                        name: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Date of Photograph (DD-MM-YYYY)
                  </label>
                  <input
                    type="text"
                    placeholder="26-12-2026"
                    value={nameDate.date}
                    onChange={(e) =>
                      setNameDate((prev) => ({
                        ...prev,
                        enabled: true,
                        date: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm font-semibold text-slate-900 outline-none focus:border-orange-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={nameDate.uppercase}
                    onChange={(e) =>
                      setNameDate((prev) => ({ ...prev, uppercase: e.target.checked }))
                    }
                    className="h-4 w-4 accent-orange-600"
                  />
                  <span>Force UPPERCASE Name (Recommended by UPSC &amp; NTA)</span>
                </label>
              </div>
            ) : null}

            {activeTab === "adjust" ? (
              <div className="space-y-4">
                <div>
                  <div className="mb-1 flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                    <span>Fine Straighten / Tilt</span>
                    <span className="font-mono">{transform.rotationDeg}°</span>
                  </div>
                  <input
                    type="range"
                    min={-15}
                    max={15}
                    step={0.5}
                    value={
                      transform.rotationDeg >= -15 && transform.rotationDeg <= 15
                        ? transform.rotationDeg
                        : 0
                    }
                    onChange={(e) =>
                      setTransform((prev) => ({
                        ...prev,
                        rotationDeg: parseFloat(e.target.value),
                      }))
                    }
                    className="w-full"
                  />
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                    <span>Brightness</span>
                    <span className="font-mono">{transform.brightness}%</span>
                  </div>
                  <input
                    type="range"
                    min={65}
                    max={140}
                    value={transform.brightness}
                    onChange={(e) =>
                      setTransform((prev) => ({
                        ...prev,
                        brightness: Number(e.target.value),
                      }))
                    }
                    className="w-full"
                  />
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                    <span>Contrast</span>
                    <span className="font-mono">{transform.contrast}%</span>
                  </div>
                  <input
                    type="range"
                    min={65}
                    max={150}
                    value={transform.contrast}
                    onChange={(e) =>
                      setTransform((prev) => ({
                        ...prev,
                        contrast: Number(e.target.value),
                      }))
                    }
                    className="w-full"
                  />
                </div>
              </div>
            ) : null}
          </div>

          {/* Trust Footer inside Workbench */}
          <div className="mt-6 flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>
              <strong>Zero-Upload Guarantee:</strong> All resizing, DPI binary patching &amp; white-paper
              cleanup run inside your browser.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
