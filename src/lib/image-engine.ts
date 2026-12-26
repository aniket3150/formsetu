/**
 * FormSetu Client-Side Image Processing Engine
 * 100% On-Device: Zero uploads, real binary JFIF DPI patching, dual-bound exact KB targeting,
 * adaptive white-paper signature cleaning, and official Name & Date (DOP) strip rendering.
 */

export type OutputFormat = "image/jpeg" | "image/png" | "image/webp";
export type InkMode = "black" | "blue" | "original";

export interface ImageTransform {
  zoom: number; // 1.0 to 3.5
  offsetX: number; // -1 to 1 normalized pan
  offsetY: number; // -1 to 1 normalized pan
  rotationDeg: number; // degrees (-180 to 180)
  flipX: boolean;
  brightness: number; // 50 to 150 (100 = neutral)
  contrast: number; // 50 to 150 (100 = neutral)
}

export interface NameDateOptions {
  enabled: boolean;
  name: string;
  date: string; // e.g., 26-12-2026
  uppercase: boolean;
}

export interface SignatureCleanOptions {
  enabled: boolean;
  strength: number; // 0 to 100 (default 62)
  inkMode: InkMode;
}

export interface ProcessOptions {
  targetWidth: number;
  targetHeight: number;
  minKB: number;
  maxKB: number;
  dpi: number;
  format: OutputFormat;
  backgroundColor: string;
  transform: ImageTransform;
  nameDate: NameDateOptions;
  signatureClean: SignatureCleanOptions;
  enforceMinKB: boolean;
}

export interface ProcessedImageResult {
  blob: Blob;
  url: string;
  bytes: number;
  kb: number;
  width: number;
  height: number;
  dpi: number;
  verifiedDpi: number | null;
  quality: number;
  format: OutputFormat;
  passedMinKB: boolean;
  passedMaxKB: boolean;
  passedDimensions: boolean;
  paddedBytes: number;
}

export const DEFAULT_TRANSFORM: ImageTransform = {
  zoom: 1,
  offsetX: 0,
  offsetY: 0,
  rotationDeg: 0,
  flipX: false,
  brightness: 100,
  contrast: 100,
};

/**
 * Patch or insert the JFIF APP0 DPI header inside raw JPEG bytes.
 * Crucial for Indian portals (UTIITSL 300/600 DPI, Protean NSDL 200 DPI).
 */
export function patchJpegDpi(jpegBytes: Uint8Array, dpi: number): Uint8Array {
  if (jpegBytes.length < 4 || jpegBytes[0] !== 0xff || jpegBytes[1] !== 0xd8) {
    return jpegBytes;
  }

  const safeDpi = Math.max(72, Math.min(1200, Math.round(dpi)));
  const hi = (safeDpi >> 8) & 0xff;
  const lo = safeDpi & 0xff;

  // Check if an APP0 JFIF segment already starts at offset 2
  if (
    jpegBytes.length >= 20 &&
    jpegBytes[2] === 0xff &&
    jpegBytes[3] === 0xe0 &&
    jpegBytes[6] === 0x4a && // 'J'
    jpegBytes[7] === 0x46 && // 'F'
    jpegBytes[8] === 0x49 && // 'I'
    jpegBytes[9] === 0x46 && // 'F'
    jpegBytes[10] === 0x00
  ) {
    const out = new Uint8Array(jpegBytes);
    out[13] = 0x01; // units: dots per inch
    out[14] = hi;
    out[15] = lo;
    out[16] = hi;
    out[17] = lo;
    return out;
  }

  // Otherwise insert a clean 18-byte JFIF 1.01 APP0 segment right after SOI
  const app0 = new Uint8Array([
    0xff, 0xe0, // APP0 marker
    0x00, 0x10, // Length = 16 bytes
    0x4a, 0x46, 0x49, 0x46, 0x00, // "JFIF\0"
    0x01, 0x01, // Version 1.01
    0x01, // Density units = DPI
    hi, lo, // Xdensity
    hi, lo, // Ydensity
    0x00, 0x00, // No thumbnail
  ]);

  const out = new Uint8Array(jpegBytes.length + app0.length);
  out[0] = 0xff;
  out[1] = 0xd8;
  out.set(app0, 2);
  out.set(jpegBytes.subarray(2), 2 + app0.length);
  return out;
}

/**
 * Reads back the embedded DPI from the JPEG JFIF APP0 header for genuine verification.
 */
export function verifyJpegDpi(jpegBytes: Uint8Array): number | null {
  if (jpegBytes.length < 20 || jpegBytes[0] !== 0xff || jpegBytes[1] !== 0xd8) {
    return null;
  }
  let offset = 2;
  while (offset + 4 < jpegBytes.length) {
    if (jpegBytes[offset] !== 0xff) break;
    const marker = jpegBytes[offset + 1];
    if (marker === 0xda || marker === 0xd9) break; // SOS or EOI
    const segLen = (jpegBytes[offset + 2] << 8) | jpegBytes[offset + 3];
    if (
      marker === 0xe0 &&
      segLen >= 16 &&
      jpegBytes[offset + 4] === 0x4a &&
      jpegBytes[offset + 5] === 0x46 &&
      jpegBytes[offset + 6] === 0x49 &&
      jpegBytes[offset + 7] === 0x46 &&
      jpegBytes[offset + 8] === 0x00
    ) {
      const units = jpegBytes[offset + 11];
      const xDensity = (jpegBytes[offset + 12] << 8) | jpegBytes[offset + 13];
      if (units === 1) return xDensity;
      if (units === 2) return Math.round(xDensity * 2.54);
      return xDensity;
    }
    if (segLen < 2) break;
    offset += 2 + segLen;
  }
  return null;
}

/**
 * Safely pads a JPEG using standard COM (0xFF 0xFE) comment markers right before EOI (0xFF 0xD9)
 * when even 99% quality is below a portal's minimum KB limit (e.g. RRB 30-49KB or IBPS 20-50KB).
 */
export function padJpegToMinBytes(
  jpegBytes: Uint8Array,
  targetMinBytes: number
): { bytes: Uint8Array; paddedBytes: number } {
  if (jpegBytes.length >= targetMinBytes) {
    return { bytes: jpegBytes, paddedBytes: 0 };
  }
  // Locate trailing EOI (0xFF 0xD9)
  let eoiIndex = jpegBytes.length - 2;
  if (jpegBytes[eoiIndex] !== 0xff || jpegBytes[eoiIndex + 1] !== 0xd9) {
    return { bytes: jpegBytes, paddedBytes: 0 };
  }

  let needed = targetMinBytes - jpegBytes.length;
  const chunks: Uint8Array[] = [];
  const maxPayloadPerCom = 60000;

  while (needed > 0) {
    const payloadLen = Math.min(maxPayloadPerCom, Math.max(2, needed - 4));
    const segLen = payloadLen + 2;
    const com = new Uint8Array(4 + payloadLen);
    com[0] = 0xff;
    com[1] = 0xfe; // COM marker
    com[2] = (segLen >> 8) & 0xff;
    com[3] = segLen & 0xff;
    // Fill with ASCII space (0x20) — harmless, standards-compliant
    com.fill(0x20, 4);
    chunks.push(com);
    needed -= com.length;
  }

  const totalExtra = chunks.reduce((acc, c) => acc + c.length, 0);
  const out = new Uint8Array(jpegBytes.length + totalExtra);
  out.set(jpegBytes.subarray(0, eoiIndex), 0);
  let cursor = eoiIndex;
  for (const c of chunks) {
    out.set(c, cursor);
    cursor += c.length;
  }
  out[cursor] = 0xff;
  out[cursor + 1] = 0xd9;

  return { bytes: out, paddedBytes: totalExtra };
}

/**
 * Adaptive paper-whitening and ink-darkening filter for scanned/phone signatures.
 * Turns grey/shadowy notebook photos into pure #FFFFFF background with crisp black/blue ink.
 */
export function cleanSignatureImageData(
  imageData: ImageData,
  strength: number,
  inkMode: InkMode
): void {
  const data = imageData.data;
  const pixelCount = data.length / 4;
  if (pixelCount === 0) return;

  // Build luminance histogram to find the paper white-point adaptively (75th percentile)
  const hist = new Uint32Array(256);
  for (let i = 0; i < data.length; i += 4) {
    const lum = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
    hist[lum]++;
  }

  let cumulative = 0;
  let paperLum = 220;
  const targetPercentile = pixelCount * 0.72;
  for (let v = 0; v < 256; v++) {
    cumulative += hist[v];
    if (cumulative >= targetPercentile) {
      paperLum = Math.max(115, v);
      break;
    }
  }

  // Strength 0..100 adjusts threshold relative to estimated paper luminance
  const normStrength = Math.max(0, Math.min(100, strength)) / 100;
  const whiteCutoff = Math.max(80, paperLum - (18 + normStrength * 52));
  const darkCutoff = Math.max(20, whiteCutoff - (72 - normStrength * 28));
  const span = Math.max(12, whiteCutoff - darkCutoff);

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    if (lum >= whiteCutoff) {
      data[i] = 255;
      data[i + 1] = 255;
      data[i + 2] = 255;
      data[i + 3] = 255;
    } else if (lum <= darkCutoff) {
      if (inkMode === "black") {
        data[i] = 14;
        data[i + 1] = 16;
        data[i + 2] = 22;
      } else if (inkMode === "blue") {
        data[i] = 15;
        data[i + 1] = 44;
        data[i + 2] = 148;
      } else {
        // Darken original ink slightly
        data[i] = Math.round(r * 0.65);
        data[i + 1] = Math.round(g * 0.65);
        data[i + 2] = Math.round(b * 0.65);
      }
      data[i + 3] = 255;
    } else {
      // Smooth anti-aliased transition between dark ink and pure white paper
      const t = (lum - darkCutoff) / span;
      const eased = t * t * (3 - 2 * t);
      if (inkMode === "black") {
        const val = Math.round(14 + eased * (255 - 14));
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
      } else if (inkMode === "blue") {
        data[i] = Math.round(15 + eased * (255 - 15));
        data[i + 1] = Math.round(44 + eased * (255 - 44));
        data[i + 2] = Math.round(148 + eased * (255 - 148));
      } else {
        data[i] = Math.round(r * 0.65 + eased * (255 - r * 0.65));
        data[i + 1] = Math.round(g * 0.65 + eased * (255 - g * 0.65));
        data[i + 2] = Math.round(b * 0.65 + eased * (255 - b * 0.65));
      }
      data[i + 3] = 255;
    }
  }
}

/**
 * Renders the transformed source image onto an exact-dimension HTMLCanvasElement
 * with optional signature background cleanup and official Name & Date (DOP) bottom banner.
 */
export function renderToCanvas(
  img: HTMLImageElement,
  options: ProcessOptions
): HTMLCanvasElement {
  const width = Math.max(32, Math.min(4000, Math.round(options.targetWidth)));
  const height = Math.max(32, Math.min(4000, Math.round(options.targetHeight)));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  // Fill background (pure white for exam portals / JPEG transparency removal)
  ctx.fillStyle = options.backgroundColor || "#FFFFFF";
  ctx.fillRect(0, 0, width, height);

  // Reserve bottom strip if Name & Date of Photo (DOP) is enabled
  const hasNameDate =
    options.nameDate.enabled &&
    (options.nameDate.name.trim().length > 0 || options.nameDate.date.trim().length > 0);
  const stripHeight = hasNameDate ? Math.max(26, Math.round(height * 0.165)) : 0;
  const photoAreaHeight = height - stripHeight;

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, width, photoAreaHeight);
  ctx.clip();

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // Cover-fit calculation considering rotation
  const rad = (options.transform.rotationDeg * Math.PI) / 180;
  const isRotatedQuarter = Math.abs(Math.round(options.transform.rotationDeg / 90)) % 2 === 1;
  const srcW = isRotatedQuarter ? img.naturalHeight : img.naturalWidth;
  const srcH = isRotatedQuarter ? img.naturalWidth : img.naturalHeight;

  const baseScale = Math.max(width / srcW, photoAreaHeight / srcH);
  const finalScale = baseScale * options.transform.zoom;

  const panX = options.transform.offsetX * width * 0.65;
  const panY = options.transform.offsetY * photoAreaHeight * 0.65;

  if (options.transform.brightness !== 100 || options.transform.contrast !== 100) {
    ctx.filter = `brightness(${options.transform.brightness}%) contrast(${options.transform.contrast}%)`;
  }

  ctx.translate(width / 2 + panX, photoAreaHeight / 2 + panY);
  ctx.rotate(rad);
  if (options.transform.flipX) {
    ctx.scale(-1, 1);
  }

  const drawW = img.naturalWidth * finalScale;
  const drawH = img.naturalHeight * finalScale;
  ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();

  // Apply adaptive signature cleaner if enabled
  if (options.signatureClean.enabled) {
    const imgData = ctx.getImageData(0, 0, width, photoAreaHeight);
    cleanSignatureImageData(
      imgData,
      options.signatureClean.strength,
      options.signatureClean.inkMode
    );
    ctx.putImageData(imgData, 0, 0);
  }

  // Draw official white Name & Date of Photo strip at bottom
  if (hasNameDate) {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, photoAreaHeight, width, stripHeight);

    // Subtle crisp top hairline border separating photo and label
    ctx.fillStyle = "#0F172A";
    ctx.fillRect(0, photoAreaHeight, width, Math.max(1, Math.round(height * 0.004)));

    const rawName = options.nameDate.name.trim();
    const displayName = options.nameDate.uppercase ? rawName.toUpperCase() : rawName;
    const displayDate = options.nameDate.date.trim()
      ? `DOP: ${options.nameDate.date.trim()}`
      : "";

    const lines = [displayName, displayDate].filter(Boolean);
    ctx.fillStyle = "#000000";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const maxTextWidth = width * 0.92;
    const baseFontSize =
      lines.length === 2
        ? Math.max(9, Math.floor(stripHeight * 0.36))
        : Math.max(10, Math.floor(stripHeight * 0.5));

    lines.forEach((line, idx) => {
      let fontSize = baseFontSize;
      ctx.font = `700 ${fontSize}px Arial, Helvetica, sans-serif`;
      while (ctx.measureText(line).width > maxTextWidth && fontSize > 7) {
        fontSize -= 1;
        ctx.font = `700 ${fontSize}px Arial, Helvetica, sans-serif`;
      }

      const y =
        lines.length === 2
          ? photoAreaHeight + stripHeight * (idx === 0 ? 0.33 : 0.72)
          : photoAreaHeight + stripHeight * 0.52;

      ctx.fillText(line, width / 2, y);
    });
  }

  return canvas;
}

function canvasToBytes(
  canvas: HTMLCanvasElement,
  format: OutputFormat,
  quality: number
): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) {
          reject(new Error("Failed to encode image"));
          return;
        }
        const buf = await blob.arrayBuffer();
        resolve(new Uint8Array(buf));
      },
      format,
      quality
    );
  });
}

/**
 * Encodes canvas to exact target KB window [minKB, maxKB] with real JFIF DPI injection.
 */
export async function processImageForExam(
  img: HTMLImageElement,
  options: ProcessOptions
): Promise<ProcessedImageResult> {
  const canvas = renderToCanvas(img, options);
  const maxBytes = Math.round(options.maxKB * 1024);
  const minBytes = Math.round(options.minKB * 1024);

  // Aim at ~84% of maxKB (or midpoint when range is narrow) for maximum visual clarity within bounds
  const idealTargetBytes = Math.max(
    minBytes + Math.round((maxBytes - minBytes) * 0.35),
    Math.min(maxBytes - 512, Math.round(maxBytes * 0.86))
  );

  let finalBytes: Uint8Array;
  let chosenQuality = 0.92;
  let paddedBytes = 0;

  if (options.format === "image/png") {
    finalBytes = await canvasToBytes(canvas, "image/png", 1);
    chosenQuality = 1;
  } else {
    // Binary search quality in [0.08, 0.98]
    let low = 0.08;
    let high = 0.98;
    let bestValid: { bytes: Uint8Array; quality: number } | null = null;
    let smallestSeen: { bytes: Uint8Array; quality: number } | null = null;

    for (let iter = 0; iter < 11; iter++) {
      const mid = (low + high) / 2;
      let raw = await canvasToBytes(canvas, options.format, mid);
      if (options.format === "image/jpeg") {
        raw = patchJpegDpi(raw, options.dpi);
      }

      if (!smallestSeen || raw.length < smallestSeen.bytes.length) {
        smallestSeen = { bytes: raw, quality: mid };
      }

      if (raw.length <= maxBytes) {
        bestValid = { bytes: raw, quality: mid };
        if (raw.length >= idealTargetBytes) {
          // Close enough to sweet spot
          low = mid;
        } else {
          low = mid;
        }
      } else {
        high = mid;
      }
    }

    if (bestValid) {
      finalBytes = bestValid.bytes;
      chosenQuality = bestValid.quality;
    } else if (smallestSeen) {
      finalBytes = smallestSeen.bytes;
      chosenQuality = smallestSeen.quality;
    } else {
      finalBytes = await canvasToBytes(canvas, options.format, 0.8);
      if (options.format === "image/jpeg") {
        finalBytes = patchJpegDpi(finalBytes, options.dpi);
      }
    }

    // If portal enforces minimum KB and output is still too small, pad safely via JPEG COM segment
    if (
      options.format === "image/jpeg" &&
      options.enforceMinKB &&
      minBytes > 0 &&
      finalBytes.length < minBytes &&
      minBytes <= maxBytes
    ) {
      const safePadTarget = Math.min(
        maxBytes - 256,
        minBytes + Math.min(2048, Math.round((maxBytes - minBytes) * 0.3))
      );
      const padded = padJpegToMinBytes(finalBytes, Math.max(minBytes + 128, safePadTarget));
      finalBytes = padded.bytes;
      paddedBytes = padded.paddedBytes;
    }
  }

  const verifiedDpi =
    options.format === "image/jpeg" ? verifyJpegDpi(finalBytes) : null;

  const blob = new Blob([finalBytes as unknown as BlobPart], { type: options.format });
  const url = URL.createObjectURL(blob);
  const kb = Number((finalBytes.length / 1024).toFixed(2));

  return {
    blob,
    url,
    bytes: finalBytes.length,
    kb,
    width: canvas.width,
    height: canvas.height,
    dpi: options.dpi,
    verifiedDpi,
    quality: Math.round(chosenQuality * 100),
    format: options.format,
    passedMinKB: options.minKB <= 0 || kb >= options.minKB,
    passedMaxKB: kb <= options.maxKB,
    passedDimensions:
      canvas.width === Math.round(options.targetWidth) &&
      canvas.height === Math.round(options.targetHeight),
    paddedBytes,
  };
}

/**
 * Generates an instant realistic synthetic sample photo or signature file on-device
 * so users can test every feature in 1 click without hunting for a file.
 */
export function generateSampleFile(kind: "photo" | "signature"): Promise<File> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement("canvas");
    if (kind === "photo") {
      canvas.width = 700;
      canvas.height = 900;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas unavailable"));

      // Studio light off-white gradient background
      const grad = ctx.createLinearGradient(0, 0, 0, 900);
      grad.addColorStop(0, "#F8FAFC");
      grad.addColorStop(1, "#E2E8F0");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 700, 900);

      // Shoulders / formal shirt & blazer
      ctx.fillStyle = "#1E293B";
      ctx.beginPath();
      ctx.ellipse(350, 910, 290, 240, 0, Math.PI, 0);
      ctx.fill();

      // White shirt collar
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.moveTo(270, 675);
      ctx.lineTo(350, 795);
      ctx.lineTo(430, 675);
      ctx.closePath();
      ctx.fill();

      // Neck
      ctx.fillStyle = "#D99B72";
      ctx.fillRect(298, 560, 104, 130);

      // Ears
      ctx.fillStyle = "#D99B72";
      ctx.beginPath();
      ctx.ellipse(205, 415, 24, 48, 0, 0, Math.PI * 2);
      ctx.ellipse(495, 415, 24, 48, 0, 0, Math.PI * 2);
      ctx.fill();

      // Face oval
      ctx.fillStyle = "#E5AC84";
      ctx.beginPath();
      ctx.ellipse(350, 405, 145, 185, 0, 0, Math.PI * 2);
      ctx.fill();

      // Hair
      ctx.fillStyle = "#171717";
      ctx.beginPath();
      ctx.ellipse(350, 275, 152, 108, 0, Math.PI, 0);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(215, 330, 26, 70, 0.15, 0, Math.PI * 2);
      ctx.ellipse(485, 330, 26, 70, -0.15, 0, Math.PI * 2);
      ctx.fill();

      // Eyes & eyebrows
      ctx.fillStyle = "#1E1B18";
      ctx.beginPath();
      ctx.ellipse(295, 395, 16, 10, 0, 0, Math.PI * 2);
      ctx.ellipse(405, 395, 16, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = "#1E1B18";
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(265, 362);
      ctx.quadraticCurveTo(295, 350, 325, 364);
      ctx.moveTo(375, 364);
      ctx.quadraticCurveTo(405, 350, 435, 362);
      ctx.stroke();

      // Nose & gentle neutral smile
      ctx.strokeStyle = "#B87A56";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(350, 395);
      ctx.lineTo(342, 462);
      ctx.lineTo(362, 466);
      ctx.stroke();

      ctx.strokeStyle = "#9A5B44";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(350, 495, 42, 0.18 * Math.PI, 0.82 * Math.PI);
      ctx.stroke();

      // Subtle watermark note so user knows it's demo
      ctx.fillStyle = "rgba(15, 23, 42, 0.35)";
      ctx.font = "600 22px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("SAMPLE DEMO PHOTO", 350, 865);

      canvas.toBlob(
        (blob) => {
          if (!blob) return reject(new Error("Sample generation failed"));
          resolve(new File([blob], "sample-passport-photo.jpg", { type: "image/jpeg" }));
        },
        "image/jpeg",
        0.95
      );
    } else {
      // Synthetic phone-captured signature with slight grey shadow so cleaner shines!
      canvas.width = 900;
      canvas.height = 360;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas unavailable"));

      // Realistic uneven warm-grey indoor phone shadow paper
      const grad = ctx.createLinearGradient(0, 0, 900, 360);
      grad.addColorStop(0, "#DDDAD2");
      grad.addColorStop(0.55, "#CECBC2");
      grad.addColorStop(1, "#BDBAB0");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 900, 360);

      // Subtle notebook ruled lines (which our cleaner removes!)
      ctx.strokeStyle = "rgba(130, 150, 175, 0.25)";
      ctx.lineWidth = 2;
      for (let y = 70; y < 340; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(900, y);
        ctx.stroke();
      }

      // Cursive running-hand signature strokes
      ctx.strokeStyle = "#1E293B";
      ctx.lineWidth = 9;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(140, 235);
      ctx.bezierCurveTo(170, 95, 235, 90, 225, 215);
      ctx.bezierCurveTo(215, 260, 265, 165, 295, 185);
      ctx.bezierCurveTo(325, 205, 310, 240, 345, 220);
      ctx.bezierCurveTo(385, 195, 395, 130, 420, 145);
      ctx.bezierCurveTo(440, 160, 415, 245, 460, 225);
      ctx.bezierCurveTo(510, 200, 520, 165, 560, 195);
      ctx.bezierCurveTo(595, 225, 625, 155, 675, 185);
      ctx.bezierCurveTo(725, 215, 740, 175, 775, 165);
      ctx.stroke();

      // Classic signature underline flourish
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(165, 268);
      ctx.quadraticCurveTo(460, 242, 745, 260);
      ctx.stroke();

      canvas.toBlob(
        (blob) => {
          if (!blob) return reject(new Error("Sample signature failed"));
          resolve(new File([blob], "sample-phone-signature.jpg", { type: "image/jpeg" }));
        },
        "image/jpeg",
        0.92
      );
    }
  });
}
