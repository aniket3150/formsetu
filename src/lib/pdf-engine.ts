/**
 * FormSetu Browser-Only PDF Engine
 * Dynamically loads pdf-lib only when invoked so initial page JS stays ultra-light.
 * 100% client-side: Aadhaar, PAN, Marksheets & Caste Certificates never leave the device.
 */

export interface PdfOutputResult {
  blob: Blob;
  url: string;
  bytes: number;
  kb: number;
  pageCount: number;
  qualityUsed?: number;
}

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Could not decode image: ${file.name}`));
    };
    img.src = url;
  });
}

function renderCompressedImageToJpeg(
  img: HTMLImageElement,
  maxWidth: number,
  quality: number
): Promise<{ bytes: Uint8Array; width: number; height: number }> {
  const scale = Math.min(1, maxWidth / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(120, Math.round(img.naturalWidth * scale));
  const h = Math.max(120, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, w, h);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, w, h);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) return reject(new Error("JPEG encoding failed"));
        const buf = await blob.arrayBuffer();
        resolve({ bytes: new Uint8Array(buf), width: w, height: h });
      },
      "image/jpeg",
      quality
    );
  });
}

/**
 * Converts one or more certificate/marksheet images into a clean A4 PDF
 * automatically tuned to stay under maxKB (e.g. 100KB, 200KB, 300KB, 500KB).
 */
export async function imagesToTargetKbPdf(
  files: File[],
  maxKB: number,
  pageMode: "a4" | "fit" = "a4"
): Promise<PdfOutputResult> {
  const { PDFDocument } = await import("pdf-lib");
  const loadedImages = await Promise.all(files.map(loadImageElement));

  const maxBytes = maxKB * 1024;
  // Progressive profiles from sharp to compact
  const profiles = [
    { maxDim: 1650, quality: 0.85 },
    { maxDim: 1450, quality: 0.72 },
    { maxDim: 1240, quality: 0.6 },
    { maxDim: 1080, quality: 0.5 },
    { maxDim: 920, quality: 0.42 },
    { maxDim: 780, quality: 0.35 },
    { maxDim: 660, quality: 0.28 },
    { maxDim: 560, quality: 0.22 },
  ];

  let bestBytes: Uint8Array | null = null;
  let bestQuality = 85;

  for (const profile of profiles) {
    const pdfDoc = await PDFDocument.create();
    pdfDoc.setTitle("Exam Document — FormSetu");
    pdfDoc.setProducer("FormSetu Client-Side PDF Studio");

    for (const img of loadedImages) {
      const encoded = await renderCompressedImageToJpeg(
        img,
        profile.maxDim,
        profile.quality
      );
      const embedded = await pdfDoc.embedJpg(encoded.bytes);

      if (pageMode === "a4") {
        const isLandscape = encoded.width > encoded.height * 1.15;
        const pageW = isLandscape ? 841.89 : 595.28;
        const pageH = isLandscape ? 595.28 : 841.89;
        const margin = 24;
        const availW = pageW - margin * 2;
        const availH = pageH - margin * 2;
        const ratio = Math.min(availW / encoded.width, availH / encoded.height);
        const drawW = encoded.width * ratio;
        const drawH = encoded.height * ratio;

        const page = pdfDoc.addPage([pageW, pageH]);
        page.drawImage(embedded, {
          x: (pageW - drawW) / 2,
          y: (pageH - drawH) / 2,
          width: drawW,
          height: drawH,
        });
      } else {
        const page = pdfDoc.addPage([encoded.width, encoded.height]);
        page.drawImage(embedded, {
          x: 0,
          y: 0,
          width: encoded.width,
          height: encoded.height,
        });
      }
    }

    const pdfBytes = await pdfDoc.save({ useObjectStreams: true });
    bestBytes = pdfBytes;
    bestQuality = Math.round(profile.quality * 100);
    if (pdfBytes.length <= maxBytes) {
      break;
    }
  }

  if (!bestBytes) throw new Error("Failed to build PDF");

  const blob = new Blob([bestBytes as unknown as BlobPart], { type: "application/pdf" });
  return {
    blob,
    url: URL.createObjectURL(blob),
    bytes: bestBytes.length,
    kb: Number((bestBytes.length / 1024).toFixed(2)),
    pageCount: loadedImages.length,
    qualityUsed: bestQuality,
  };
}

/**
 * Merges multiple PDF files in order into a single clean PDF document.
 */
export async function mergePdfFiles(files: File[]): Promise<PdfOutputResult> {
  const { PDFDocument } = await import("pdf-lib");
  const merged = await PDFDocument.create();
  merged.setProducer("FormSetu Client-Side PDF Studio");

  let totalPages = 0;
  for (const file of files) {
    const buf = await file.arrayBuffer();
    const src = await PDFDocument.load(buf, { ignoreEncryption: true });
    const indices = src.getPageIndices();
    const copiedPages = await merged.copyPages(src, indices);
    copiedPages.forEach((p) => merged.addPage(p));
    totalPages += copiedPages.length;
  }

  const outBytes = await merged.save({ useObjectStreams: true });
  const blob = new Blob([outBytes as unknown as BlobPart], { type: "application/pdf" });
  return {
    blob,
    url: URL.createObjectURL(blob),
    bytes: outBytes.length,
    kb: Number((outBytes.length / 1024).toFixed(2)),
    pageCount: totalPages,
  };
}

/**
 * Parses a human page-range expression like "1-3, 5, 7-8" into 0-based page indices.
 */
export function parsePageRange(expr: string, maxPages: number): number[] {
  const result = new Set<number>();
  const parts = expr
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  for (const part of parts) {
    if (part.includes("-")) {
      const [startStr, endStr] = part.split("-").map((s) => s.trim());
      const start = Math.max(1, parseInt(startStr, 10));
      const end = Math.min(maxPages, parseInt(endStr, 10));
      if (!Number.isNaN(start) && !Number.isNaN(end) && start <= end) {
        for (let p = start; p <= end; p++) {
          result.add(p - 1);
        }
      }
    } else {
      const p = parseInt(part, 10);
      if (!Number.isNaN(p) && p >= 1 && p <= maxPages) {
        result.add(p - 1);
      }
    }
  }

  return Array.from(result).sort((a, b) => a - b);
}

/**
 * Reads page count from a PDF file locally.
 */
export async function inspectPdfPageCount(file: File): Promise<number> {
  const { PDFDocument } = await import("pdf-lib");
  const buf = await file.arrayBuffer();
  const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
  return doc.getPageCount();
}

/**
 * Extracts selected pages (e.g. "1-2, 4") from a PDF and optimizes object streams.
 */
export async function extractPdfPages(
  file: File,
  rangeExpression: string
): Promise<PdfOutputResult> {
  const { PDFDocument } = await import("pdf-lib");
  const buf = await file.arrayBuffer();
  const src = await PDFDocument.load(buf, { ignoreEncryption: true });
  const total = src.getPageCount();
  const indices = parsePageRange(rangeExpression, total);
  if (indices.length === 0) {
    throw new Error(`No valid pages found in "${rangeExpression}" (document has ${total} pages).`);
  }

  const outDoc = await PDFDocument.create();
  outDoc.setProducer("FormSetu Client-Side PDF Studio");
  const copied = await outDoc.copyPages(src, indices);
  copied.forEach((p) => outDoc.addPage(p));

  const outBytes = await outDoc.save({ useObjectStreams: true });
  const blob = new Blob([outBytes as unknown as BlobPart], { type: "application/pdf" });
  return {
    blob,
    url: URL.createObjectURL(blob),
    bytes: outBytes.length,
    kb: Number((outBytes.length / 1024).toFixed(2)),
    pageCount: indices.length,
  };
}
