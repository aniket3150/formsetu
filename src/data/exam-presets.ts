export type ExamCategory =
  | "Central Govt"
  | "Medical & Engg"
  | "PAN & Passport"
  | "Banking & Railway"
  | "State PSC & Police"
  | "Teaching & PG";

export interface DocumentPreset {
  id: string;
  label: string; // e.g., "Passport Photo", "Signature", "Left Thumb Impression"
  kind: "photo" | "signature" | "document";
  widthPx: number;
  heightPx: number;
  physicalSize: string; // e.g., "3.5 cm × 4.5 cm"
  minKB: number;
  maxKB: number;
  dpi: number;
  format: "image/jpeg";
  suggestNameDate?: boolean;
  suggestSignatureClean?: boolean;
  showFaceGuide?: boolean;
  note: string;
}

export interface ExamSpec {
  slug: string;
  shortName: string;
  fullName: string;
  authority: string;
  category: ExamCategory;
  badgeText: string;
  popular?: boolean;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroSubtitle: string;
  livePhotoAlert?: string;
  officialNotes: string[];
  rejectionReasons: string[];
  presets: DocumentPreset[];
  faqs: Array<{ question: string; answer: string }>;
  relatedSlugs: string[];
}

export const EXAM_SPECS: ExamSpec[] = [
  {
    slug: "ssc-cgl-photo-signature-resizer",
    shortName: "SSC CGL / CHSL",
    fullName: "SSC CGL, CHSL, MTS & CPO Photo & Signature Resizer",
    authority: "Staff Selection Commission (ssc.gov.in)",
    category: "Central Govt",
    badgeText: "10–20 KB Sign",
    popular: true,
    metaTitle: "SSC CGL & CHSL Signature & Photo Resizer (10–20 KB Exact Size) — Free Online",
    metaDescription:
      "Resize SSC CGL, CHSL, MTS & CPO signature to exact 10–20 KB (4.0×2.0 cm) and photo to 20–50 KB instantly in your browser. Pure white background cleaner + zero upload.",
    keywords: [
      "ssc cgl signature resize 10 to 20 kb",
      "ssc chsl photo signature resizer",
      "ssc mts signature size converter",
      "ssc.gov.in signature upload error fix",
    ],
    heroSubtitle:
      "Convert your SSC signature to exact 10–20 KB (4.0 × 2.0 cm) with crisp white background and black ink — plus compliant passport photo sizing in one click.",
    livePhotoAlert:
      "SSC OTR (ssc.gov.in) uses Live Webcam/Mobile Camera capture for photographs. Use our Signature Resizer (10–20 KB) and White Background Cleaner for your signature upload, or Passport Photo preset for offline/document uploads.",
    officialNotes: [
      "Signature must be in running handwriting (capital/BLOCK letters are strictly rejected by SSC).",
      "Sign with a black ink pen on plain unlined white paper — remove phone shadows using our 1-click Signature Cleaner.",
      "File must be standard JPEG/JPG format strictly between 10 KB and 20 KB.",
      "Avoid blurred, rotated, or miniature signatures inside a large blank border.",
    ],
    rejectionReasons: [
      "Signature written in ALL CAPS (block letters) instead of running hand.",
      "File size below 10 KB (e.g., 7 KB) or above 20 KB causing portal validation failure.",
      "Grey/dark shadowed phone photo of signature instead of bright white paper.",
      "Vertical or tilted signature image instead of clean horizontal 2:1 orientation.",
    ],
    presets: [
      {
        id: "ssc-signature",
        label: "SSC Signature (10–20 KB)",
        kind: "signature",
        widthPx: 240,
        heightPx: 120,
        physicalSize: "4.0 cm × 2.0 cm",
        minKB: 10,
        maxKB: 20,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Exact 2:1 horizontal ratio, 10–20 KB JPEG, black ink on pure white background.",
      },
      {
        id: "ssc-photo",
        label: "SSC Passport Photo (20–50 KB)",
        kind: "photo",
        widthPx: 276,
        heightPx: 354,
        physicalSize: "3.5 cm × 4.5 cm",
        minKB: 20,
        maxKB: 50,
        dpi: 200,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "Standard 3.5×4.5 cm passport photo without cap or spectacles (20–50 KB).",
      },
    ],
    faqs: [
      {
        question: "What is the exact SSC CGL / CHSL signature size in KB and pixels?",
        answer:
          "SSC requires your signature in JPEG format between 10 KB and 20 KB with a horizontal aspect ratio of 4.0 cm width × 2.0 cm height (e.g. 240×120 px or 140×60+ px).",
      },
      {
        question: "Why does SSC reject my signature even when the KB size is right?",
        answer:
          "Common rejections happen due to grey/shadowed paper backgrounds, capital block letters, blurred ink, or rotated photos. FormSetu's 1-click Signature Cleaner turns your paper pure white and darkens the ink.",
      },
      {
        question: "Does SSC still accept uploaded photos or only live photos?",
        answer:
          "On the new ssc.gov.in portal, SSC mandates Live Photo capture via webcam or the mySSC app (plain background, no glasses/cap). You still must upload a scanned JPEG signature of 10–20 KB.",
      },
      {
        question: "What if my compressed signature becomes smaller than 10 KB?",
        answer:
          "Most online tools accidentally compress crisp signatures to 5–8 KB, which SSC rejects. FormSetu guarantees your output stays safely between 10 KB and 20 KB automatically.",
      },
      {
        question: "Is my signature or photo uploaded to any server?",
        answer:
          "No. FormSetu processes every image 100% locally inside your browser RAM. Zero bytes leave your phone or PC.",
      },
    ],
    relatedSlugs: [
      "ssc-gd-photo-signature-resizer",
      "rrb-ntpc-signature-resizer",
      "upsc-photo-signature-resizer",
      "ibps-po-photo-signature-resizer",
    ],
  },
  {
    slug: "pan-card-utiitsl-photo-resizer",
    shortName: "PAN Card (UTIITSL)",
    fullName: "PAN Card UTIITSL Photo (300 DPI) & Signature (600 DPI) Resizer",
    authority: "UTIITSL PAN Portal (pan.utiitsl.com)",
    category: "PAN & Passport",
    badgeText: "300 & 600 DPI",
    popular: true,
    metaTitle: "UTIITSL PAN Card Photo (213×213, 300 DPI) & Signature (600 DPI) Resizer",
    metaDescription:
      "Resize PAN Card photo to exact 213×213 px, 300 DPI, under 30 KB & signature to 400×200 px, 600 DPI, under 60 KB with real binary JFIF DPI injection for UTIITSL.",
    keywords: [
      "utiitsl pan card photo resizer 213x213 300 dpi",
      "pan card signature resize 600 dpi under 60kb",
      "uti pan photo dpi converter online free",
      "pan card upload error 300 dpi fix",
    ],
    heroSubtitle:
      "Real binary 300 DPI & 600 DPI JFIF header injection! Fixes the #1 UTIITSL PAN upload error where regular resizers output 72/96 DPI.",
    officialNotes: [
      "UTIITSL strictly validates embedded JPEG DPI metadata: 300 DPI for Photo and 600 DPI for Signature.",
      "Photo MUST be an exact 1:1 square of 213 × 213 pixels and strictly under 30 KB.",
      "Signature MUST be 400 × 200 pixels (or black/white 600 DPI) and strictly under 60 KB.",
      "FormSetu patches the raw JFIF APP0 header bytes and verifies the embedded DPI before download.",
    ],
    rejectionReasons: [
      "Uploading a 72 DPI or 96 DPI image (most free resizers fail to write 300/600 DPI metadata).",
      "Uploading a rectangular passport photo instead of UTIITSL's exact 213 × 213 px square.",
      "File size exceeding 30 KB for photo or 60 KB for signature.",
      "Uploading PNG or WebP renamed to .jpg instead of true JPEG encoding.",
    ],
    presets: [
      {
        id: "uti-pan-photo",
        label: "UTIITSL Photo (213×213, 300 DPI, <30 KB)",
        kind: "photo",
        widthPx: 213,
        heightPx: 213,
        physicalSize: "213 × 213 px (Square)",
        minKB: 5,
        maxKB: 29,
        dpi: 300,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "True 300 DPI embedded in JFIF header, exact 213×213 px square, under 30 KB.",
      },
      {
        id: "uti-pan-signature",
        label: "UTIITSL Signature (400×200, 600 DPI, <60 KB)",
        kind: "signature",
        widthPx: 400,
        heightPx: 200,
        physicalSize: "400 × 200 px (600 DPI)",
        minKB: 5,
        maxKB: 58,
        dpi: 600,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "True 600 DPI embedded in JFIF header, crisp white paper & black ink, under 60 KB.",
      },
    ],
    faqs: [
      {
        question: "Why does UTIITSL say 'Image DPI should be 300 DPI / 600 DPI'?",
        answer:
          "Standard browser tools and phone crops save JPEGs at 72 or 96 DPI. FormSetu directly patches the JPEG JFIF APP0 binary header to true 300 DPI (photo) and 600 DPI (signature) so UTIITSL accepts it on the first try.",
      },
      {
        question: "What are the exact UTIITSL PAN photo and signature dimensions?",
        answer:
          "UTIITSL requires Photo at 213 × 213 pixels (300 DPI, under 30 KB, JPEG) and Signature at 400 × 200 pixels (600 DPI, under 60 KB, JPEG).",
      },
      {
        question: "Can I verify that the downloaded image really has 300 DPI or 600 DPI?",
        answer:
          "Yes! FormSetu reads back the binary JFIF header of your generated file and shows a live green Verified DPI badge. You can also right-click the file on Windows → Properties → Details to see 300 dpi / 600 dpi.",
      },
      {
        question: "What about PAN Card supporting documents PDF size?",
        answer:
          "UTIITSL requires supporting PDFs (Aadhaar/Address proof) under 2 MB. Use our free PDF Studio to convert Aadhaar/documents into a compact, private PDF.",
      },
      {
        question: "Is it safe to resize my PAN photo and signature here?",
        answer:
          "100% safe. Everything runs offline inside your browser — we never upload, store, or see your photos, signatures, or documents.",
      },
    ],
    relatedSlugs: [
      "pan-card-nsdl-photo-resizer",
      "passport-seva-photo-maker",
      "ssc-cgl-photo-signature-resizer",
      "ibps-po-photo-signature-resizer",
    ],
  },
  {
    slug: "pan-card-nsdl-photo-resizer",
    shortName: "PAN Card (NSDL)",
    fullName: "Protean NSDL PAN Card Photo & Signature Resizer (200 DPI)",
    authority: "Protean eGov / NSDL (onlineservices.nsdl.com)",
    category: "PAN & Passport",
    badgeText: "200 DPI <50 KB",
    popular: true,
    metaTitle: "NSDL (Protean) PAN Card Photo & Signature Resizer — 200 DPI Under 50 KB",
    metaDescription:
      "Resize photo (3.5×2.5 cm, 200 DPI, <50 KB) and signature (2×4.5 cm, 200 DPI, <50 KB) for Protean NSDL PAN Card online application. 100% browser-based & private.",
    keywords: [
      "nsdl pan card photo resize 200 dpi",
      "protean pan photo signature size 50kb",
      "nsdl pan card signature converter",
    ],
    heroSubtitle:
      "Instant 200 DPI JPEG resizing tailored for Protean (NSDL) e-Sign & physical PAN applications — photo 3.5×2.5 cm and signature 2.0×4.5 cm under 50 KB.",
    officialNotes: [
      "Protean NSDL specifies 200 DPI color JPEG for photographs (3.5 cm height × 2.5 cm width, max 50 KB).",
      "Signature must be 2.0 cm × 4.5 cm at 200 DPI, strictly under 50 KB (use black ink on plain white paper).",
      "Supporting PDF documents on NSDL must be under 300 KB — use FormSetu PDF Studio for exact 300 KB conversion.",
    ],
    rejectionReasons: [
      "Uploading a photo larger than 50 KB or incorrect width/height orientation.",
      "Missing 200 DPI JPEG metadata tag.",
      "Dim, yellow, or lined paper behind signature.",
    ],
    presets: [
      {
        id: "nsdl-pan-photo",
        label: "NSDL PAN Photo (3.5×2.5 cm, 200 DPI, <50 KB)",
        kind: "photo",
        widthPx: 197,
        heightPx: 276,
        physicalSize: "2.5 cm × 3.5 cm (200 DPI)",
        minKB: 10,
        maxKB: 48,
        dpi: 200,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "200 DPI color JPEG, 2.5×3.5 cm ratio, strictly under 50 KB.",
      },
      {
        id: "nsdl-pan-signature",
        label: "NSDL PAN Signature (4.5×2.0 cm, 200 DPI, <50 KB)",
        kind: "signature",
        widthPx: 354,
        heightPx: 157,
        physicalSize: "4.5 cm × 2.0 cm (200 DPI)",
        minKB: 8,
        maxKB: 48,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "200 DPI JPEG, 4.5×2.0 cm ratio, clean white background under 50 KB.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between NSDL (Protean) and UTIITSL PAN photo sizes?",
        answer:
          "Protean NSDL requires 200 DPI (2.5×3.5 cm photo, 4.5×2 cm signature, both max 50 KB), while UTIITSL requires 213×213 px square photo at 300 DPI (<30 KB) and 600 DPI signature (<60 KB).",
      },
      {
        question: "Does NSDL require 200 DPI metadata?",
        answer:
          "Yes, NSDL recommends 200 DPI JPEG scans. FormSetu embeds exact 200 DPI inside your JPEG header automatically.",
      },
      {
        question: "How do I reduce Aadhaar/Document PDF to under 300 KB for NSDL?",
        answer:
          "Open our free PDF Studio from the top menu, select your Aadhaar/proof photos, pick 300 KB target limit, and download your compliant A4 PDF instantly.",
      },
      {
        question: "Can I use blue ink or black ink for NSDL PAN signature?",
        answer:
          "Black ink on plain white paper gives the cleanest contrast on printed PAN cards. Our Signature Cleaner can boost faded ink to crisp black.",
      },
      {
        question: "Are my PAN card files stored online?",
        answer:
          "Never. All resizing and DPI patching happens completely offline inside your browser.",
      },
    ],
    relatedSlugs: [
      "pan-card-utiitsl-photo-resizer",
      "passport-seva-photo-maker",
      "upsc-photo-signature-resizer",
      "ibps-po-photo-signature-resizer",
    ],
  },
  {
    slug: "upsc-photo-signature-resizer",
    shortName: "UPSC CSE / OTR",
    fullName: "UPSC CSE / IAS Photo (with Name & Date) & Signature Resizer",
    authority: "Union Public Service Commission (upsconline.nic.in)",
    category: "Central Govt",
    badgeText: "Name & DOP + 350–1000px",
    popular: true,
    metaTitle: "UPSC Photo & Signature Resizer (20–200 KB + Name & Date Strip) — Free",
    metaDescription:
      "Resize UPSC CSE, NDA, CDS & OTR photo (350–1000 px, 20–200 KB) with official Name & Date of Photo strip and UPSC signature (20–100 KB) free in your browser.",
    keywords: [
      "upsc photo resize 20 to 200 kb",
      "upsc name and date on photo maker",
      "upsc signature resizer 350x350",
      "upsc otr photo upload size",
    ],
    heroSubtitle:
      "Official UPSC photo dimensions (350–1000 px, 20–200 KB) with 1-click Name & Date of Photo (DOP) banner + Signature cleaner (20–100 KB).",
    officialNotes: [
      "UPSC requires Name of Candidate and Date of Photograph clearly printed at the bottom of the photograph.",
      "Photo dimensions must fall between 350 px and 1000 px (width & height) with 20 KB to 200 KB JPEG size.",
      "Face should occupy roughly 3/4th (75–80%) of the photo space against a plain white background.",
      "UPSC OTR signature requires black ink on white paper (350–500 px, 20–100 KB JPEG); some cycles ask for 3 vertical signatures in a single scan.",
    ],
    rejectionReasons: [
      "Missing Candidate Name or Date of Photograph (DOP) on the bottom strip.",
      "Image dimensions smaller than 350 pixels or larger than 1000 pixels.",
      "File size below 20 KB or exceeding 200 KB (photo) / 100 KB (signature).",
      "Blurred face, sunglasses, or dark colored background.",
    ],
    presets: [
      {
        id: "upsc-photo",
        label: "UPSC Photo + Name/Date (550×700, 20–200 KB)",
        kind: "photo",
        widthPx: 550,
        heightPx: 700,
        physicalSize: "3.5 cm × 4.5 cm (350–1000 px)",
        minKB: 25,
        maxKB: 190,
        dpi: 300,
        format: "image/jpeg",
        suggestNameDate: true,
        showFaceGuide: true,
        note: "Fits UPSC 350–1000 px window with automatic crisp white Name & DOP strip.",
      },
      {
        id: "upsc-signature",
        label: "UPSC Signature (450×350, 20–100 KB)",
        kind: "signature",
        widthPx: 450,
        heightPx: 350,
        physicalSize: "350–500 px (20–100 KB)",
        minKB: 22,
        maxKB: 95,
        dpi: 300,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Meets UPSC minimum 350 px pixel rule & 20–100 KB range cleanly.",
      },
    ],
    faqs: [
      {
        question: "How do I add Name and Date of Photo for UPSC CSE?",
        answer:
          "Upload your passport photo above, toggle 'Add Name & Date Strip' (enabled automatically on this page), type your Full Name and Date of Photo (DD-MM-YYYY), and download your compliant JPEG.",
      },
      {
        question: "What are the pixel limits for UPSC OTR photo and signature?",
        answer:
          "UPSC specifies minimum 350×350 pixels and maximum 1000×1000 pixels for photos (20–200 KB) and 350–500 pixels for signatures (20–100 KB).",
      },
      {
        question: "What is the UPSC Triple Signature rule?",
        answer:
          "Recent UPSC OTR guidelines ask candidates to sign 3 times vertically (one below another) with black ink on a plain white sheet, crop them cleanly together, and upload at 350–500 px (20–100 KB).",
      },
      {
        question: "How old can my UPSC photograph be?",
        answer:
          "UPSC notifications generally require a fresh photograph taken not more than 10 days before the start of the online application process, with that date printed on the photo.",
      },
      {
        question: "Does FormSetu work on mobile phones?",
        answer:
          "Yes! It works smoothly on Android Chrome and iPhone Safari with zero app installation and zero server upload.",
      },
    ],
    relatedSlugs: [
      "nda-cds-photo-resizer",
      "neet-ug-photo-resizer",
      "ssc-cgl-photo-signature-resizer",
      "uppsc-photo-resizer",
    ],
  },
  {
    slug: "neet-ug-photo-resizer",
    shortName: "NEET UG (NTA)",
    fullName: "NTA NEET UG Passport, Postcard 4×6, Signature & Thumb Resizer",
    authority: "National Testing Agency (neet.nta.nic.in)",
    category: "Medical & Engg",
    badgeText: "Passport + 4×6 Postcard",
    popular: true,
    metaTitle: "NEET UG Photo, 4×6 Postcard Photo, Signature & Thumb Resizer — Free",
    metaDescription:
      "Resize NEET UG Passport Photo (10–200 KB + Name & Date + 80% face guide), Postcard 4×6 Photo, Signature (10–100 KB) & Thumb Impression free online.",
    keywords: [
      "neet ug photo resizer 10 to 200 kb",
      "neet postcard photo 4x6 size converter",
      "neet name and date photo maker",
      "neet thumb impression resize",
    ],
    heroSubtitle:
      "All 4 NEET UG uploads in one studio: Passport Photo (with 80% face guide + Name/Date), 4×6 Postcard Photo, Signature, and Left/Right Finger Impressions.",
    officialNotes: [
      "NEET UG requires BOTH a Passport-size photo and a 4×6 inch Postcard-size photo (both 10–200 KB JPEG, white background, 80% face with ears visible).",
      "Candidate's Name and Date of Photo must appear cleanly at the bottom of the photograph.",
      "Signature should be in running hand with black ink on white paper (10–100 KB JPEG).",
      "Left and right hand fingers & thumb impressions should be scanned clearly on white paper (10–200 KB JPEG).",
    ],
    rejectionReasons: [
      "Uploading passport-ratio image into the 4×6 Postcard photo slot.",
      "Face too small (less than 80% of frame) or ears hidden.",
      "Missing Name and Date of Photograph on the white strip.",
      "Smudged or low-contrast thumb/signature scans.",
    ],
    presets: [
      {
        id: "neet-passport",
        label: "NEET Passport Photo (10–200 KB)",
        kind: "photo",
        widthPx: 413,
        heightPx: 531,
        physicalSize: "3.5 cm × 4.5 cm (300 DPI)",
        minKB: 15,
        maxKB: 190,
        dpi: 300,
        format: "image/jpeg",
        suggestNameDate: true,
        showFaceGuide: true,
        note: "White background, 80% face coverage, Name & Date strip ready.",
      },
      {
        id: "neet-postcard",
        label: "NEET 4×6 Postcard Photo (10–200 KB)",
        kind: "photo",
        widthPx: 600,
        heightPx: 900,
        physicalSize: "4 inch × 6 inch (2:3 Ratio)",
        minKB: 25,
        maxKB: 190,
        dpi: 300,
        format: "image/jpeg",
        suggestNameDate: true,
        showFaceGuide: true,
        note: "Exact 4×6 inch (2:3) vertical postcard aspect ratio, 10–200 KB JPEG.",
      },
      {
        id: "neet-signature",
        label: "NEET Signature (10–100 KB)",
        kind: "signature",
        widthPx: 400,
        heightPx: 160,
        physicalSize: "400 × 160 px",
        minKB: 12,
        maxKB: 90,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Clean black ink running-hand signature on pure white background.",
      },
      {
        id: "neet-thumb",
        label: "NEET Fingers & Thumb (10–200 KB)",
        kind: "document",
        widthPx: 800,
        heightPx: 500,
        physicalSize: "800 × 500 px",
        minKB: 15,
        maxKB: 190,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: false,
        note: "Clear blue/black ink left & right fingers and thumb impression scan.",
      },
    ],
    faqs: [
      {
        question: "What is the pixel size for NEET 4×6 Postcard Photo?",
        answer:
          "A 4×6 inch postcard photo has a 2:3 vertical aspect ratio (e.g. 600×900 px or 800×1200 px) in JPEG format between 10 KB and 200 KB.",
      },
      {
        question: "Is Name and Date mandatory on NEET UG photographs?",
        answer:
          "Yes, NTA recommends printing the candidate's Name and Date of Photo capture on a clean white strip at the bottom of both passport and postcard photographs.",
      },
      {
        question: "How do I check the 80% face coverage rule for NEET?",
        answer:
          "Turn on the built-in '80% Face Guide' inside FormSetu's cropper — align your head & ears inside the oval guide using the zoom slider before downloading.",
      },
      {
        question: "Can I resize my NEET Class 10 certificate PDF too?",
        answer:
          "Yes! NTA asks for Class 10/Category PDFs between 50 KB and 300 KB. Use FormSetu PDF Studio to convert marksheet photos into an exact under-300 KB A4 PDF.",
      },
      {
        question: "Is FormSetu completely free for NEET aspirants?",
        answer:
          "Yes, 100% free with unlimited downloads, no watermark, and zero login required.",
      },
    ],
    relatedSlugs: [
      "jee-main-photo-signature-resizer",
      "cuet-ug-photo-resizer",
      "upsc-photo-signature-resizer",
      "gate-photo-signature-resizer",
    ],
  },
  {
    slug: "jee-main-photo-signature-resizer",
    shortName: "JEE Main (NTA)",
    fullName: "NTA JEE Main Photo & Signature Resizer",
    authority: "National Testing Agency (jeemain.nta.nic.in)",
    category: "Medical & Engg",
    badgeText: "10–200 KB + 80% Face",
    popular: true,
    metaTitle: "JEE Main Photo (10–200 KB) & Signature Resizer — NTA Compliant",
    metaDescription:
      "Resize NTA JEE Main photograph (10–200 KB, 80% face visibility guide) and signature (10–100 KB) in seconds. 100% browser-based, free & private.",
    keywords: [
      "jee main photo resize 10 to 200 kb",
      "jee main signature size converter",
      "nta photo 80 percent face crop tool",
    ],
    heroSubtitle:
      "Instant NTA JEE Main photo (10–200 KB) with 80% face framing guide and signature cleaner (10–100 KB) — zero upload, zero watermark.",
    officialNotes: [
      "Photograph must show 80% face (without mask) including ears clearly against a white background.",
      "Photo JPEG size: 10 KB to 200 KB (3.5 cm × 4.5 cm).",
      "Signature JPEG size: 10 KB to 100 KB (some windows specify 4–30 KB; choose compact preset if your form asks for under 30 KB).",
      "Spectacles are allowed only if used regularly without glare; sunglasses/caps are not permitted.",
    ],
    rejectionReasons: [
      "Dark or busy background behind candidate's head.",
      "Selfie with tilted head or cropped ears.",
      "Signature in capital letters or faint pencil/shadowed scan.",
    ],
    presets: [
      {
        id: "jee-photo",
        label: "JEE Main Photo (10–200 KB)",
        kind: "photo",
        widthPx: 413,
        heightPx: 531,
        physicalSize: "3.5 cm × 4.5 cm",
        minKB: 15,
        maxKB: 190,
        dpi: 300,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "White background, 80% face coverage, crisp 10–200 KB JPEG.",
      },
      {
        id: "jee-signature",
        label: "JEE Signature (10–30 KB Safe for All Cycles)",
        kind: "signature",
        widthPx: 350,
        heightPx: 140,
        physicalSize: "350 × 140 px",
        minKB: 10,
        maxKB: 29,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "10–29 KB passes BOTH NTA's 4–30 KB and 10–100 KB validation rules!",
      },
    ],
    faqs: [
      {
        question: "Why does FormSetu target 10–29 KB for JEE Main signature?",
        answer:
          "Because some NTA JEE Main cycles specify 4–30 KB while newer ones specify 10–100 KB. A file between 12–28 KB satisfies BOTH limits simultaneously!",
      },
      {
        question: "Is Name and Date required on JEE Main photo?",
        answer:
          "Usually NTA makes it optional for JEE Main, though adding clean Name & Date is supported if requested in your bulletin — just toggle the Name & Date switch if needed.",
      },
      {
        question: "What file format does JEE Main accept?",
        answer:
          "Strict JPEG/JPG format only. PNG or HEIC iPhone photos are rejected — FormSetu converts them automatically to pure JPEG.",
      },
      {
        question: "Can I compress my PwD / Category certificate PDF for JEE Main?",
        answer:
          "Yes, use our free PDF Studio to create a clean PDF strictly between 50 KB and 300 KB.",
      },
      {
        question: "Does it cost anything?",
        answer: "Completely free, unlimited uses, and 100% private on your own device.",
      },
    ],
    relatedSlugs: [
      "neet-ug-photo-resizer",
      "cuet-ug-photo-resizer",
      "gate-photo-signature-resizer",
      "nda-cds-photo-resizer",
    ],
  },
  {
    slug: "rrb-ntpc-signature-resizer",
    shortName: "RRB NTPC / Group D",
    fullName: "RRB NTPC, ALP, Technician & Group D Signature & Photo Resizer",
    authority: "Railway Recruitment Board (rrbapply.gov.in)",
    category: "Banking & Railway",
    badgeText: "30–49 KB Exact",
    popular: true,
    metaTitle: "RRB NTPC / ALP / Group D Signature Resizer (30–49 KB Exact Size)",
    metaDescription:
      "Resize RRB Railway signature to exact 30–49 KB (min 140×60 px) & photo (30–70 KB) for rrbapply.gov.in. Automatic min-KB compliance so portal never rejects under 30 KB!",
    keywords: [
      "rrb ntpc signature resize 30 to 49 kb",
      "rrb group d signature size converter",
      "rrb alp signature 30kb to 49kb",
      "rrbapply signature upload error",
    ],
    heroSubtitle:
      "Solves Railway's trickiest 30–49 KB signature requirement! Automatically keeps crisp signatures above 30 KB and strictly below 49 KB.",
    livePhotoAlert:
      "Current RRB CEN portals capture candidate photographs live via webcam/mobile camera. Keep your signature scanned and sized cleanly to 30–49 KB JPEG.",
    officialNotes: [
      "RRB strictly enforces a MINIMUM of 30 KB and MAXIMUM of 49 KB for signatures (some ALP/Tech windows allow up to 70 KB).",
      "Minimum dimensions: 140 × 60 pixels (we default to sharp 420 × 180 px so ink stays crisp while fitting 30–49 KB).",
      "Sign in running handwriting using black ink on plain white paper. BLOCK/CAPITAL letters lead to disqualification.",
      "FormSetu guarantees your signature will NEVER drop below 30 KB!",
    ],
    rejectionReasons: [
      "File size below 30 KB (very common with ordinary compressors!).",
      "File size 50 KB or higher exceeding the 49 KB cap.",
      "Signature written in CAPITAL letters instead of running handwriting.",
      "Greyish paper background or faint blue ink.",
    ],
    presets: [
      {
        id: "rrb-signature",
        label: "RRB Signature (30–49 KB Guaranteed)",
        kind: "signature",
        widthPx: 420,
        heightPx: 180,
        physicalSize: "5.0 cm × 2.0 cm (min 140×60 px)",
        minKB: 31,
        maxKB: 48,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Smart dual-bound sizing guarantees output between 31 KB and 48 KB!",
      },
      {
        id: "rrb-photo",
        label: "RRB Passport Photo (30–70 KB)",
        kind: "photo",
        widthPx: 320,
        heightPx: 400,
        physicalSize: "35 mm × 45 mm",
        minKB: 32,
        maxKB: 68,
        dpi: 200,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "Plain white background, 30–70 KB JPEG for CEN / verification uploads.",
      },
    ],
    faqs: [
      {
        question: "Why is my RRB signature only 12 KB when I need 30–49 KB?",
        answer:
          "Small signatures on white backgrounds compress very tightly in JPEG. Unlike basic resizers, FormSetu uses high-clarity 420×180 scaling plus standards-compliant JPEG metadata sizing so your file lands cleanly between 31 KB and 48 KB!",
      },
      {
        question: "What are the exact RRB NTPC / Group D signature rules?",
        answer:
          "JPEG format, 30 KB to 49 KB, minimum 140×60 pixels, signed in running hand with black ink on plain white paper.",
      },
      {
        question: "Can I sign in Hindi or English for RRB?",
        answer:
          "Yes, you may sign in English or Hindi in running hand (never in block capital letters), and use the exact same signature at the exam center.",
      },
      {
        question: "Does RRB need a SC/ST travel pass certificate PDF?",
        answer:
          "Yes, usually under 500 KB JPEG/PDF. You can convert your certificate cleanly with our PDF Studio or Custom Resizer.",
      },
      {
        question: "Will FormSetu add any watermark?",
        answer: "Never. Zero watermarks, zero signups, 100% free.",
      },
    ],
    relatedSlugs: [
      "ssc-cgl-photo-signature-resizer",
      "ibps-po-photo-signature-resizer",
      "ssc-gd-photo-signature-resizer",
      "bihar-police-photo-resizer",
    ],
  },
  {
    slug: "ibps-po-photo-signature-resizer",
    shortName: "IBPS PO / Clerk",
    fullName: "IBPS PO, Clerk, RRB & SO All 4 Uploads Resizer",
    authority: "Institute of Banking Personnel Selection (ibps.in)",
    category: "Banking & Railway",
    badgeText: "Photo+Sign+Thumb+Decl",
    popular: true,
    metaTitle: "IBPS PO / Clerk Photo, Signature, Thumb & Handwritten Declaration Resizer",
    metaDescription:
      "Resize all 4 IBPS uploads: Photo (20–50 KB, 200×230), Signature (10–20 KB, 140×60), Left Thumb (20–50 KB, 240×240) & Handwritten Declaration (50–100 KB, 800×400).",
    keywords: [
      "ibps po photo resize 200x230 20 to 50 kb",
      "ibps handwritten declaration resize 800x400 50 to 100 kb",
      "ibps left thumb impression size 240x240",
      "ibps clerk signature 140x60 10 to 20 kb",
    ],
    heroSubtitle:
      "All 4 mandatory IBPS banking uploads pre-configured to official pixel & KB specs — including the tricky 800×400 Handwritten Declaration (50–100 KB)!",
    officialNotes: [
      "Photo: 200 × 230 pixels, 20 KB to 50 KB JPEG (plus live webcam/QR capture on IBPS portal).",
      "Signature: 140 × 60 pixels, 10 KB to 20 KB JPEG, black ink on white paper (no capital letters).",
      "Left Thumb Impression: 240 × 240 pixels (200 DPI), 20 KB to 50 KB JPEG, black/blue ink on white paper.",
      "Handwritten Declaration: 800 × 400 pixels (200 DPI), 50 KB to 100 KB JPEG, written in English with black ink on white paper.",
    ],
    rejectionReasons: [
      "Handwritten declaration written in CAPITAL letters or compressed below 50 KB.",
      "Left thumb impression uploaded in portrait ratio instead of 240×240 square.",
      "Signature exceeding 20 KB or below 10 KB.",
      "Photo distorted because aspect ratio wasn't 200×230.",
    ],
    presets: [
      {
        id: "ibps-photo",
        label: "IBPS Photo (200×230, 20–50 KB)",
        kind: "photo",
        widthPx: 200,
        heightPx: 230,
        physicalSize: "4.5 cm × 3.5 cm (200×230 px)",
        minKB: 21,
        maxKB: 48,
        dpi: 200,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "Exact 200×230 px dimensions, guaranteed 21–48 KB JPEG.",
      },
      {
        id: "ibps-signature",
        label: "IBPS Signature (140×60, 10–20 KB)",
        kind: "signature",
        widthPx: 140,
        heightPx: 60,
        physicalSize: "140 × 60 px",
        minKB: 11,
        maxKB: 19,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Exact 140×60 px dimensions, guaranteed 11–19 KB JPEG.",
      },
      {
        id: "ibps-thumb",
        label: "IBPS Left Thumb (240×240, 20–50 KB)",
        kind: "document",
        widthPx: 240,
        heightPx: 240,
        physicalSize: "3 cm × 3 cm (240×240 px)",
        minKB: 21,
        maxKB: 48,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: false,
        note: "Square 240×240 px at 200 DPI, strictly 20–50 KB.",
      },
      {
        id: "ibps-declaration",
        label: "IBPS Declaration (800×400, 50–100 KB)",
        kind: "document",
        widthPx: 800,
        heightPx: 400,
        physicalSize: "10 cm × 5 cm (800×400 px)",
        minKB: 52,
        maxKB: 98,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Exact 800×400 px at 200 DPI, white paper cleaner + 50–100 KB guaranteed.",
      },
    ],
    faqs: [
      {
        question: "What is the exact IBPS Handwritten Declaration text?",
        answer:
          "\"I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.\" Write it in English with black ink on white paper.",
      },
      {
        question: "Why does my 140×60 IBPS signature always end up under 10 KB?",
        answer:
          "At 140×60 pixels, normal compressors produce a 3–6 KB JPEG which IBPS immediately rejects as 'below 10 KB'. FormSetu's dual-bound engine guarantees 11–19 KB automatically!",
      },
      {
        question: "What are all 4 IBPS file size limits?",
        answer:
          "Photo: 20–50 KB (200×230 px), Signature: 10–20 KB (140×60 px), Left Thumb: 20–50 KB (240×240 px), Handwritten Declaration: 50–100 KB (800×400 px).",
      },
      {
        question: "Does this also work for IBPS RRB PO / Clerk and IBPS SO?",
        answer: "Yes! All IBPS portals (PO, Clerk, SO, RRB) share the exact same 4 specifications.",
      },
      {
        question: "Can I clean shadows off my Handwritten Declaration photo?",
        answer:
          "Yes! Select the IBPS Declaration preset and adjust the Signature/Paper Cleaner slider so your phone snapshot looks like a flatbed scanner output.",
      },
    ],
    relatedSlugs: [
      "sbi-po-photo-resizer",
      "rrb-ntpc-signature-resizer",
      "ssc-cgl-photo-signature-resizer",
      "upsc-photo-signature-resizer",
    ],
  },
  {
    slug: "sbi-po-photo-resizer",
    shortName: "SBI PO / Clerk",
    fullName: "SBI PO, Clerk (JA) & CBO Photo, Signature & Declaration Resizer",
    authority: "State Bank of India (sbi.co.in/careers)",
    category: "Banking & Railway",
    badgeText: "200×230 + 50–100 KB",
    metaTitle: "SBI PO & Clerk Photo, Signature, Thumb & Declaration Resizer — Free",
    metaDescription:
      "Resize SBI PO & SBI Clerk Photo (200×230 px, 20–50 KB), Signature (140×60 px, 10–20 KB), Left Thumb & Handwritten Declaration (800×400 px, 50–100 KB) free.",
    keywords: [
      "sbi po photo resize 20 to 50 kb",
      "sbi clerk handwritten declaration size",
      "sbi signature resizer 10 to 20 kb",
    ],
    heroSubtitle:
      "100% compliant pixel and KB presets for SBI PO, SBI Junior Associate (Clerk), and SBI SO forms — zero portal rejection.",
    officialNotes: [
      "SBI follows IBPS upload standards: Photo 200×230 px (20–50 KB), Signature 140×60 px (10–20 KB).",
      "Left Thumb Impression: 240×240 px (20–50 KB), Handwritten Declaration: 800×400 px (50–100 KB).",
      "Always write the SBI declaration in your own handwriting in English (black ink, white paper).",
    ],
    rejectionReasons: [
      "Using block letters in signature or handwritten declaration.",
      "File size falling outside strict 10–20 KB or 20–50 KB bounds.",
      "Blurry thumbprint or tilted declaration photo.",
    ],
    presets: [
      {
        id: "sbi-photo",
        label: "SBI Photo (200×230, 20–50 KB)",
        kind: "photo",
        widthPx: 200,
        heightPx: 230,
        physicalSize: "4.5 cm × 3.5 cm",
        minKB: 21,
        maxKB: 48,
        dpi: 200,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "Exact 200×230 px JPEG, guaranteed 20–50 KB.",
      },
      {
        id: "sbi-signature",
        label: "SBI Signature (140×60, 10–20 KB)",
        kind: "signature",
        widthPx: 140,
        heightPx: 60,
        physicalSize: "140 × 60 px",
        minKB: 11,
        maxKB: 19,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Exact 140×60 px JPEG, clean white paper, 10–20 KB.",
      },
      {
        id: "sbi-thumb",
        label: "SBI Left Thumb (240×240, 20–50 KB)",
        kind: "document",
        widthPx: 240,
        heightPx: 240,
        physicalSize: "240 × 240 px",
        minKB: 21,
        maxKB: 48,
        dpi: 200,
        format: "image/jpeg",
        note: "200 DPI square thumbprint JPEG.",
      },
      {
        id: "sbi-declaration",
        label: "SBI Declaration (800×400, 50–100 KB)",
        kind: "document",
        widthPx: 800,
        heightPx: 400,
        physicalSize: "800 × 400 px",
        minKB: 52,
        maxKB: 98,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Crisp white paper, 800×400 px, 50–100 KB.",
      },
    ],
    faqs: [
      {
        question: "What is the SBI PO / Clerk photo size in pixels?",
        answer: "200 × 230 pixels in JPEG format between 20 KB and 50 KB.",
      },
      {
        question: "What is the SBI Handwritten Declaration text?",
        answer:
          "Check the latest SBI notification carefully — SBI sometimes includes Date of Birth inside the declaration sentence. Write it in black ink on white paper and resize to 800×400 px (50–100 KB).",
      },
      {
        question: "Why does SBI reject under-10 KB signatures?",
        answer:
          "SBI's form validator enforces both minimum (10 KB) and maximum (20 KB) bounds. FormSetu handles both bounds automatically.",
      },
      {
        question: "Can I use this for SBI CBO and SBI SO?",
        answer: "Yes, the upload specs are identical across SBI recruitment portals.",
      },
      {
        question: "Is my data stored?",
        answer: "No, 100% browser-side processing with zero uploads.",
      },
    ],
    relatedSlugs: [
      "ibps-po-photo-signature-resizer",
      "rrb-ntpc-signature-resizer",
      "ssc-cgl-photo-signature-resizer",
      "upsc-photo-signature-resizer",
    ],
  },
  {
    slug: "passport-seva-photo-maker",
    shortName: "Passport Seva",
    fullName: "Indian Passport Seva & Visa Photo Maker (2×2 Inch, 300 DPI)",
    authority: "Passport Seva / MEA (passportindia.gov.in)",
    category: "PAN & Passport",
    badgeText: "2×2 Inch 300 DPI",
    popular: true,
    metaTitle: "Indian Passport Seva & Visa Photo Maker (2×2 Inch, 600×600 px, 300 DPI)",
    metaDescription:
      "Create exact 2×2 inch (600×600 px, 300 DPI) Indian Passport Seva, OCI & Visa digital photos with 80% face guide and exact KB compression free online.",
    keywords: [
      "indian passport photo size 2x2 inch online",
      "passport seva photo resizer 600x600 300 dpi",
      "oci passport photo maker free",
    ],
    heroSubtitle:
      "Exact 2×2 inch (51×51 mm / 600×600 px at 300 DPI) ICAO-compliant passport & OCI photos with eye-level framing guide.",
    officialNotes: [
      "Indian Passport / OCI / US Visa digital photos use a 2×2 inch (51×51 mm) square format at 300 DPI (600×600 pixels).",
      "Background must be plain white without shadows, glasses glare, or headwear (except religious).",
      "Head height should cover roughly 50–69% of the image height with neutral expression and both ears visible.",
    ],
    rejectionReasons: [
      "Shadows behind head/ears or off-white/colored walls.",
      "Red-eye, glasses reflection, or cropped top of head.",
      "Non-square aspect ratio instead of exact 1:1 (600×600 px).",
    ],
    presets: [
      {
        id: "passport-2x2",
        label: "Indian Passport / OCI / Visa (600×600, 300 DPI)",
        kind: "photo",
        widthPx: 600,
        heightPx: 600,
        physicalSize: "2×2 inch / 51×51 mm (300 DPI)",
        minKB: 25,
        maxKB: 240,
        dpi: 300,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "True 300 DPI JFIF header, exact 600×600 px square, under 240 KB.",
      },
      {
        id: "passport-35x45",
        label: "Schengen / UK / Std 35×45 mm (413×531, 300 DPI)",
        kind: "photo",
        widthPx: 413,
        heightPx: 531,
        physicalSize: "35 mm × 45 mm (300 DPI)",
        minKB: 20,
        maxKB: 200,
        dpi: 300,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "Standard 35×45 mm passport/visa format at 300 DPI.",
      },
    ],
    faqs: [
      {
        question: "What is the pixel size of a 2×2 inch Indian passport photo at 300 DPI?",
        answer: "2 inches × 300 DPI = exactly 600 × 600 pixels in JPEG format.",
      },
      {
        question: "Does Passport Seva accept 35×45 mm or 2×2 inch?",
        answer:
          "Indian OCI, e-Visa, and Passport online portals commonly use 2×2 inch (600×600 px, 300 DPI) while physical prints & Schengen visas use 35×45 mm. Both presets are ready above.",
      },
      {
        question: "Can I use a phone photo taken against a white wall?",
        answer:
          "Yes! Stand in even natural daylight facing a window with a plain white wall behind you, avoid shadows, and align your face inside our oval guide.",
      },
      {
        question: "What should the file size be for Indian e-Visa / OCI photo?",
        answer:
          "Typically 10 KB to 300 KB (or under 240 KB for US Visa). Our preset keeps it crisp under 240 KB.",
      },
      {
        question: "Is my photo private?",
        answer: "Yes — processed strictly on your device with zero server storage.",
      },
    ],
    relatedSlugs: [
      "pan-card-utiitsl-photo-resizer",
      "pan-card-nsdl-photo-resizer",
      "upsc-photo-signature-resizer",
      "neet-ug-photo-resizer",
    ],
  },
  {
    slug: "ssc-gd-photo-signature-resizer",
    shortName: "SSC GD Constable",
    fullName: "SSC GD Constable Signature & Photo Resizer",
    authority: "Staff Selection Commission (ssc.gov.in)",
    category: "Central Govt",
    badgeText: "10–20 KB Sign",
    metaTitle: "SSC GD Constable Signature (10–20 KB) & Photo Resizer — Free Online",
    metaDescription:
      "Resize SSC GD Constable signature to 10–20 KB (4×2 cm) with white background cleaner & passport photo to 20–50 KB instantly on mobile.",
    keywords: [
      "ssc gd signature size 10 to 20 kb",
      "ssc gd photo resizer online",
      "ssc gd form signature background white",
    ],
    heroSubtitle:
      "Fast mobile-friendly SSC GD signature converter (10–20 KB, 4.0×2.0 cm) with instant white-paper cleanup.",
    livePhotoAlert:
      "SSC GD uses Live Photo capture on ssc.gov.in / mySSC App. Use this tool for your 10–20 KB running-hand signature.",
    officialNotes: [
      "Signature must be 10 KB to 20 KB JPEG, horizontal 4.0 cm × 2.0 cm.",
      "Never write signature in capital/block letters.",
      "Use black ink on clean white unlined paper.",
    ],
    rejectionReasons: [
      "Blurred or miniature signature.",
      "Grey phone shadow making signature unreadable.",
      "Capital letter signature.",
    ],
    presets: [
      {
        id: "ssc-gd-sign",
        label: "SSC GD Signature (10–20 KB)",
        kind: "signature",
        widthPx: 240,
        heightPx: 120,
        physicalSize: "4.0 cm × 2.0 cm",
        minKB: 10,
        maxKB: 20,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Guaranteed 10–20 KB JPEG, pure white background.",
      },
      {
        id: "ssc-gd-photo",
        label: "SSC GD Photo (20–50 KB)",
        kind: "photo",
        widthPx: 276,
        heightPx: 354,
        physicalSize: "3.5 cm × 4.5 cm",
        minKB: 20,
        maxKB: 50,
        dpi: 200,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "3.5×4.5 cm passport photo, 20–50 KB.",
      },
    ],
    faqs: [
      {
        question: "What is the exact SSC GD signature KB size?",
        answer: "Between 10 KB and 20 KB in JPEG format (4.0 cm × 2.0 cm).",
      },
      {
        question: "Can I make my SSC GD signature on my mobile phone?",
        answer:
          "Yes! Snap a clear photo of your signature on plain white paper, upload here, keep Signature Cleaner ON, and download the 10–20 KB JPEG.",
      },
      {
        question: "Is blue pen allowed in SSC GD signature?",
        answer:
          "Black ink is strongly recommended. Our cleaner can also convert dark blue/faint strokes into crisp black.",
      },
      {
        question: "Should I check my SSC GD age eligibility too?",
        answer:
          "Yes! Try our free Exam Age Calculator to check 18–23 years + OBC/SC/ST relaxation on the official cutoff date.",
      },
      {
        question: "Is FormSetu free?",
        answer: "100% free and private — no login or upload.",
      },
    ],
    relatedSlugs: [
      "ssc-cgl-photo-signature-resizer",
      "up-police-photo-resizer",
      "bihar-police-photo-resizer",
      "rrb-ntpc-signature-resizer",
    ],
  },
  {
    slug: "cuet-ug-photo-resizer",
    shortName: "CUET UG / PG",
    fullName: "NTA CUET UG & PG Photo & Signature Resizer",
    authority: "National Testing Agency (exams.nta.ac.in/CUET-UG)",
    category: "Medical & Engg",
    badgeText: "10–200 KB & 4–30 KB",
    metaTitle: "CUET UG / PG Photo (10–200 KB) & Signature (4–30 KB) Resizer — Free",
    metaDescription:
      "Resize NTA CUET UG & PG photograph (10–200 KB, 80% face visibility) and signature (4–30 KB) cleanly in your browser with zero uploads.",
    keywords: [
      "cuet ug photo resize 10 to 200 kb",
      "cuet signature resize 4 to 30 kb",
      "nta cuet pg photo converter",
    ],
    heroSubtitle:
      "Fast NTA CUET UG/PG photo (10–200 KB, 80% face) and signature (4–30 KB) resizer built for instant approval.",
    officialNotes: [
      "Photo must be 10 KB to 200 KB JPEG with 80% face visible (including ears) against a white background.",
      "Signature must be 4 KB to 30 KB JPEG on plain white paper in running handwriting.",
      "Category / PwBD / Class 10 certificates must be PDF between 50 KB and 300 KB.",
    ],
    rejectionReasons: [
      "Signature exceeding 30 KB limit.",
      "Photo background too dark or wearing sunglasses/cap.",
      "Uploading PNG instead of JPEG.",
    ],
    presets: [
      {
        id: "cuet-photo",
        label: "CUET Photo (10–200 KB)",
        kind: "photo",
        widthPx: 413,
        heightPx: 531,
        physicalSize: "3.5 cm × 4.5 cm",
        minKB: 15,
        maxKB: 185,
        dpi: 300,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "80% face coverage, white background, 10–200 KB JPEG.",
      },
      {
        id: "cuet-signature",
        label: "CUET Signature (4–30 KB)",
        kind: "signature",
        widthPx: 300,
        heightPx: 120,
        physicalSize: "300 × 120 px",
        minKB: 6,
        maxKB: 28,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Guaranteed 6–28 KB JPEG — passes 4–30 KB rule cleanly.",
      },
    ],
    faqs: [
      {
        question: "What is the CUET UG signature size limit?",
        answer: "4 KB to 30 KB in JPEG/JPG format.",
      },
      {
        question: "Does CUET UG require Name and Date on the photo?",
        answer:
          "Usually optional unless stated in the latest bulletin, and you can toggle Name & Date strip on in 1 click if needed.",
      },
      {
        question: "How do I resize my CUET EWS/OBC-NCL PDF under 300 KB?",
        answer: "Use our free PDF Studio → Images to Target-KB PDF (select 300 KB).",
      },
      {
        question: "Does this work for CUET PG as well?",
        answer: "Yes, CUET UG and CUET PG share the exact same NTA photo & signature limits.",
      },
      {
        question: "Is it safe?",
        answer: "Yes, processed 100% on your device.",
      },
    ],
    relatedSlugs: [
      "neet-ug-photo-resizer",
      "jee-main-photo-signature-resizer",
      "cat-photo-resizer",
      "ctet-photo-resizer",
    ],
  },
  {
    slug: "gate-photo-signature-resizer",
    shortName: "GATE (IIT)",
    fullName: "GATE Exam Photo (480×640) & Signature (560×160) Resizer",
    authority: "IIT / IISc GATE Organizing Institute",
    category: "Medical & Engg",
    badgeText: "480×640 & 560×160",
    metaTitle: "GATE Photo (480×640, 5–200 KB) & Signature (560×160) Resizer — Free",
    metaDescription:
      "Resize GATE exam passport photo to 480×640 px (3.5×4.5 cm, 5–200 KB) and signature to 560×160 px (3–200 KB) with official GOAPS compliance checks.",
    keywords: [
      "gate photo resizer 480x640",
      "gate signature size 560x160",
      "goaps gate photo aspect ratio converter",
    ],
    heroSubtitle:
      "Exact GOAPS aspect ratios: 480×640 px passport photo (5–200 KB) & 560×160 px (3.5:1) signature (3–200 KB) with white background cleanup.",
    officialNotes: [
      "GATE GOAPS enforces strict aspect ratios: Photo 0.66–0.89 (ideal 480×640 px, 5–200 KB JPEG).",
      "Signature must be inside a 2×7 cm box (ideal 560×160 px, min 80×280 px, 3–200 KB JPEG) with black/dark blue ink on white paper.",
      "Face must occupy 60–70% of the photo against a plain white background.",
    ],
    rejectionReasons: [
      "Signature cropped too loosely with empty margins (GATE requires signature to fill 70–80% of the box!).",
      "Photo pixel count below 240×320 or outside allowed aspect ratio.",
      "Shadows or yellowish paper behind signature.",
    ],
    presets: [
      {
        id: "gate-photo",
        label: "GATE Photo (480×640, 5–200 KB)",
        kind: "photo",
        widthPx: 480,
        heightPx: 640,
        physicalSize: "3.5 cm × 4.5 cm (480×640 px)",
        minKB: 15,
        maxKB: 190,
        dpi: 300,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "Exact 3:4 GOAPS ratio (480×640 px), 5–200 KB JPEG.",
      },
      {
        id: "gate-signature",
        label: "GATE Signature (560×160, 3–200 KB)",
        kind: "signature",
        widthPx: 560,
        heightPx: 160,
        physicalSize: "7 cm × 2 cm (560×160 px)",
        minKB: 10,
        maxKB: 180,
        dpi: 300,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Exact 3.5:1 GOAPS box ratio (560×160 px), pure white background.",
      },
    ],
    faqs: [
      {
        question: "Why does GOAPS reject GATE signatures?",
        answer:
          "GOAPS checks that the signature fills 70–80% of a rectangular 2×7 cm (560×160 px) box without huge blank white margins. Zoom in slightly using FormSetu's zoom slider so your signature fills the frame nicely.",
      },
      {
        question: "What are the exact GATE photo dimensions?",
        answer:
          "Maximum 480×640 pixels and minimum 240×320 pixels in JPEG format between 5 KB and 200 KB.",
      },
      {
        question: "Can I use dark blue ink for GATE signature?",
        answer:
          "Yes, GATE allows black or dark blue ink on plain white paper. Pick 'Black' or 'Blue' ink boost in our Signature Cleaner.",
      },
      {
        question: "Can I convert my B.Tech CGPA to Percentage for the GATE form?",
        answer: "Yes! Use our free CGPA to Percentage Calculator with VTU, AKTU, Anna Univ, Mumbai Univ & CBSE presets.",
      },
      {
        question: "Are my files uploaded anywhere?",
        answer: "No, 100% browser-only.",
      },
    ],
    relatedSlugs: [
      "jee-main-photo-signature-resizer",
      "cat-photo-resizer",
      "upsc-photo-signature-resizer",
      "neet-ug-photo-resizer",
    ],
  },
  {
    slug: "cat-photo-resizer",
    shortName: "CAT (IIM)",
    fullName: "IIM CAT Exam Photo & Signature Resizer",
    authority: "Indian Institutes of Management (iimcat.ac.in)",
    category: "Teaching & PG",
    badgeText: "30×45mm & 80×35mm",
    metaTitle: "IIM CAT Photo (30×45mm) & Signature (80×35mm, <80 KB) Resizer — Free",
    metaDescription:
      "Resize IIM CAT passport photo (1200×1200 max, white background) and signature (80×35 mm, under 80 KB) cleanly in your browser.",
    keywords: [
      "iim cat photo resize online",
      "cat exam signature 80x35mm under 80kb",
      "cat form photo size converter",
    ],
    heroSubtitle:
      "Clean, sharp IIM CAT photograph (white background, 150+ DPI) and signature (80×35 mm, strictly under 80 KB).",
    officialNotes: [
      "CAT Photo: 30 mm × 45 mm (or 1200×1200 max, minimum 150 DPI, plain white background, under 1 MB / crisp 80–150 KB).",
      "CAT Signature: 80 mm × 35 mm, under 80 KB JPEG/JPG on pure white background.",
      "Photo must not be older than 6 months and should match printed hard copies carried to the test center.",
    ],
    rejectionReasons: [
      "Signature larger than 80 KB or cropped in square instead of wide 80×35 mm ratio.",
      "Colored or shadowed photo background.",
    ],
    presets: [
      {
        id: "cat-photo",
        label: "CAT Photo (354×531, 300 DPI, <150 KB)",
        kind: "photo",
        widthPx: 354,
        heightPx: 531,
        physicalSize: "30 mm × 45 mm (300 DPI)",
        minKB: 25,
        maxKB: 150,
        dpi: 300,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "Exact 30×45 mm aspect ratio at 300 DPI, crisp & white background.",
      },
      {
        id: "cat-signature",
        label: "CAT Signature (640×280, <80 KB)",
        kind: "signature",
        widthPx: 640,
        heightPx: 280,
        physicalSize: "80 mm × 35 mm (200 DPI)",
        minKB: 12,
        maxKB: 78,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Exact 80×35 mm aspect ratio, pure white background, under 80 KB.",
      },
    ],
    faqs: [
      {
        question: "What is the exact IIM CAT signature dimension and size?",
        answer: "80 mm × 35 mm aspect ratio, JPEG/JPG format, strictly under 80 KB.",
      },
      {
        question: "What is the CAT photo background requirement?",
        answer: "Plain white background only, recent color photo (within 6 months).",
      },
      {
        question: "Does FormSetu support CGPA to Percentage for CAT?",
        answer: "Yes! Use our CGPA Calculator to compute exact university percentage for your CAT academic section.",
      },
      {
        question: "Are my uploads private?",
        answer: "Yes, 100% browser-only.",
      },
      {
        question: "Is there any download limit?",
        answer: "Unlimited free downloads.",
      },
    ],
    relatedSlugs: [
      "gate-photo-signature-resizer",
      "cuet-ug-photo-resizer",
      "ibps-po-photo-signature-resizer",
      "upsc-photo-signature-resizer",
    ],
  },
  {
    slug: "ctet-photo-resizer",
    shortName: "CTET (CBSE)",
    fullName: "CBSE CTET Photo (10–100 KB) & Signature (3–30 KB) Resizer",
    authority: "Central Board of Secondary Education (ctet.nic.in)",
    category: "Teaching & PG",
    badgeText: "10–100 KB & 3–30 KB",
    metaTitle: "CTET Photo (10–100 KB) & Signature (3–30 KB) Resizer — Free Online",
    metaDescription:
      "Resize CBSE CTET passport photo (3.5×4.5 cm, 10–100 KB) and signature (3.5×1.5 cm, 3–30 KB) instantly in your browser.",
    keywords: [
      "ctet photo resize 10 to 100 kb",
      "ctet signature resize 3 to 30 kb",
      "cbse ctet image converter",
    ],
    heroSubtitle:
      "Exact CBSE CTET passport photo (3.5×4.5 cm, 10–100 KB) and signature (3.5×1.5 cm, 3–30 KB) in one click.",
    officialNotes: [
      "CTET Photo: 3.5 cm × 4.5 cm, 10 KB to 100 KB JPEG.",
      "CTET Signature: 3.5 cm × 1.5 cm, 3 KB to 30 KB JPEG on plain white paper.",
    ],
    rejectionReasons: [
      "Uploading signature larger than 30 KB.",
      "Blurred face or shadowed signature scan.",
    ],
    presets: [
      {
        id: "ctet-photo",
        label: "CTET Photo (10–100 KB)",
        kind: "photo",
        widthPx: 350,
        heightPx: 450,
        physicalSize: "3.5 cm × 4.5 cm",
        minKB: 12,
        maxKB: 95,
        dpi: 200,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "Exact 3.5×4.5 cm ratio, 10–100 KB JPEG.",
      },
      {
        id: "ctet-signature",
        label: "CTET Signature (3–30 KB)",
        kind: "signature",
        widthPx: 350,
        heightPx: 150,
        physicalSize: "3.5 cm × 1.5 cm",
        minKB: 5,
        maxKB: 28,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Exact 3.5×1.5 cm ratio, pure white paper, 3–30 KB.",
      },
    ],
    faqs: [
      {
        question: "What is the CTET photo and signature KB size?",
        answer: "Photo: 10–100 KB (3.5×4.5 cm), Signature: 3–30 KB (3.5×1.5 cm), both JPEG.",
      },
      {
        question: "Does CTET reject dark signature backgrounds?",
        answer: "Yes — keep Signature Cleaner ON so the background becomes crisp white.",
      },
      {
        question: "Can I use this for UPTET, BTET, REET, and KVS?",
        answer: "Yes! Most state TET and KVS/NVS portals accept these exact 3.5×4.5 cm and 3.5×1.5 cm specs.",
      },
      {
        question: "Does it work on Android mobile?",
        answer: "Yes, fully optimized for mobile browsers.",
      },
      {
        question: "Is it free?",
        answer: "100% free and private.",
      },
    ],
    relatedSlugs: [
      "bpsc-photo-signature-resizer",
      "cuet-ug-photo-resizer",
      "ssc-cgl-photo-signature-resizer",
      "uppsc-photo-resizer",
    ],
  },
  {
    slug: "nda-cds-photo-resizer",
    shortName: "UPSC NDA / CDS",
    fullName: "UPSC NDA, CDS & CAPF Photo & Signature Resizer",
    authority: "Union Public Service Commission (upsconline.nic.in)",
    category: "Central Govt",
    badgeText: "350–1000 px + DOP",
    metaTitle: "UPSC NDA & CDS Photo (with Name & Date) & Signature Resizer — Free",
    metaDescription:
      "Resize UPSC NDA, CDS & CAPF photo (350–1000 px, 20–200 KB) with Name & Date of Photo strip and signature (20–100 KB) free online.",
    keywords: [
      "nda photo resize 20 to 200 kb",
      "cds photo name and date maker",
      "upsc nda signature resizer",
    ],
    heroSubtitle:
      "Exact UPSC NDA / CDS / CAPF photo (with mandatory Name & Date strip) and 350–500 px signature resizer.",
    officialNotes: [
      "Follows UPSC OTR rules: 350–1000 px photo (20–200 KB) with Candidate Name & Date of Photo printed clearly at bottom.",
      "Signature: 350–500 px (20–100 KB) in black ink on plain white paper.",
    ],
    rejectionReasons: [
      "Missing Name & Date of Photograph on bottom strip.",
      "Dimensions under 350 px or file size under 20 KB.",
    ],
    presets: [
      {
        id: "nda-photo",
        label: "NDA / CDS Photo + Name/Date (550×700, 20–200 KB)",
        kind: "photo",
        widthPx: 550,
        heightPx: 700,
        physicalSize: "350–1000 px (20–200 KB)",
        minKB: 25,
        maxKB: 190,
        dpi: 300,
        format: "image/jpeg",
        suggestNameDate: true,
        showFaceGuide: true,
        note: "Includes official Name & Date bottom strip.",
      },
      {
        id: "nda-signature",
        label: "NDA / CDS Signature (450×350, 20–100 KB)",
        kind: "signature",
        widthPx: 450,
        heightPx: 350,
        physicalSize: "350–500 px (20–100 KB)",
        minKB: 22,
        maxKB: 95,
        dpi: 300,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Clean black ink on white paper, 20–100 KB.",
      },
    ],
    faqs: [
      {
        question: "Is Name & Date mandatory for NDA and CDS photos?",
        answer: "Yes, UPSC requires your Name and Date of Photo capture clearly visible on the photo.",
      },
      {
        question: "Can I check my NDA / CDS age eligibility here?",
        answer: "Yes! Open our Exam Age Calculator to verify your DOB against NDA (16.5–19.5 yrs) & CDS cutoffs.",
      },
      {
        question: "What file format is required?",
        answer: "Pure JPEG/JPG only.",
      },
      {
        question: "What about my Aadhaar / Photo ID PDF for UPSC?",
        answer: "UPSC asks for Photo ID PDF between 20 KB and 300 KB — use our free PDF Studio!",
      },
      {
        question: "Is my photo stored on any server?",
        answer: "Never — everything stays inside your browser.",
      },
    ],
    relatedSlugs: [
      "upsc-photo-signature-resizer",
      "ssc-cgl-photo-signature-resizer",
      "jee-main-photo-signature-resizer",
      "ssc-gd-photo-signature-resizer",
    ],
  },
  {
    slug: "bpsc-photo-signature-resizer",
    shortName: "BPSC TRE / CCE",
    fullName: "BPSC TRE & CCE (Bihar PSC) Photo & Hindi/English Signature Resizer",
    authority: "Bihar Public Service Commission (onlinebpsc.bihar.gov.in)",
    category: "State PSC & Police",
    badgeText: "25 KB Photo / 15 KB Sign",
    metaTitle: "BPSC TRE & CCE Photo (250×250, <25 KB) & Signature (220×100, <15 KB) Resizer",
    metaDescription:
      "Resize BPSC TRE & Bihar PSC photo to exact 250×250 px (max 25 KB) and Hindi/English signature to 220×100 px (max 15 KB) cleanly in your browser.",
    keywords: [
      "bpsc photo resize 250x250 25kb",
      "bpsc hindi english signature 220x100 15kb",
      "bpsc tre document size converter",
    ],
    heroSubtitle:
      "Exact BPSC portal specs: 250×250 px Photo under 25 KB & 220×100 px Hindi/English Signatures strictly under 15 KB.",
    officialNotes: [
      "BPSC requires both Hindi and English signatures separately — each 220×100 pixels and strictly max 15 KB.",
      "Photo size is 250×250 pixels, max 25 KB JPEG (BPSC also performs webcam capture during form fill).",
      "Certificates uploaded as PDF on BPSC must be under 100 KB — use FormSetu PDF Studio (100 KB target mode)!",
    ],
    rejectionReasons: [
      "Signature exceeding the super-strict 15 KB limit.",
      "Certificate PDF exceeding 100 KB.",
      "Dark paper shadows on Hindi/English signatures.",
    ],
    presets: [
      {
        id: "bpsc-photo",
        label: "BPSC Photo (250×250, <25 KB)",
        kind: "photo",
        widthPx: 250,
        heightPx: 250,
        physicalSize: "250 × 250 px",
        minKB: 5,
        maxKB: 24,
        dpi: 200,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "Exact 250×250 px square, crisp under 25 KB.",
      },
      {
        id: "bpsc-signature",
        label: "BPSC Hindi / English Sign (220×100, <15 KB)",
        kind: "signature",
        widthPx: 220,
        heightPx: 100,
        physicalSize: "220 × 100 px",
        minKB: 4,
        maxKB: 14.5,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Exact 220×100 px, crisp white background, strictly under 15 KB.",
      },
    ],
    faqs: [
      {
        question: "What is the exact BPSC Hindi & English signature size?",
        answer: "220 × 100 pixels in JPEG format, strictly under 15 KB each.",
      },
      {
        question: "How do I compress BPSC marksheet/certificate PDFs under 100 KB?",
        answer: "Open FormSetu PDF Studio, add your certificate image, pick 100 KB target limit, and download your compliant PDF.",
      },
      {
        question: "Does BPSC need both Hindi and English signatures?",
        answer: "Yes! Upload your English signature first, download it, then upload your Hindi signature with the same preset.",
      },
      {
        question: "Does this work for BPSC TRE 3.0 / 4.0 and 70th/71st CCE?",
        answer: "Yes, BPSC uses the same 250×250 (<25 KB) and 220×100 (<15 KB) upload limits.",
      },
      {
        question: "Is it free?",
        answer: "Yes, 100% free with zero uploads.",
      },
    ],
    relatedSlugs: [
      "bihar-police-photo-resizer",
      "uppsc-photo-resizer",
      "ctet-photo-resizer",
      "ssc-cgl-photo-signature-resizer",
    ],
  },
  {
    slug: "uppsc-photo-resizer",
    shortName: "UPPSC OTR / PCS",
    fullName: "UPPSC PCS, RO/ARO & OTR Photo & Signature Resizer",
    authority: "Uttar Pradesh Public Service Commission (uppsc.up.nic.in)",
    category: "State PSC & Police",
    badgeText: "5–50 KB OTR",
    metaTitle: "UPPSC PCS / RO-ARO / OTR Photo & Signature Resizer (5–50 KB) — Free",
    metaDescription:
      "Resize UPPSC OTR, PCS & RO/ARO photo (3.5×4.5 cm, 5–50 KB) and signature (3.5×1.5 cm, 5–50 KB) instantly with clean white background.",
    keywords: [
      "uppsc otr photo signature resize 50kb",
      "uppsc pcs photo size converter",
      "uppsc ro aro signature resizer",
    ],
    heroSubtitle:
      "Exact UPPSC OTR photo (3.5×4.5 cm, under 50 KB) and signature (3.5×1.5 cm, under 50 KB) — ready in seconds.",
    officialNotes: [
      "UPPSC OTR accepts Photo (3.5 cm × 4.5 cm) and Signature (3.5 cm × 1.5 cm) in JPEG format under 50 KB.",
      "Photo background should be white or light grey with front-facing view.",
      "Sign clearly with black/blue ink on pure white unlined paper.",
    ],
    rejectionReasons: [
      "File size exceeding 50 KB.",
      "Dark shadows or non-white signature paper.",
    ],
    presets: [
      {
        id: "uppsc-photo",
        label: "UPPSC Photo (3.5×4.5 cm, 5–50 KB)",
        kind: "photo",
        widthPx: 350,
        heightPx: 450,
        physicalSize: "3.5 cm × 4.5 cm",
        minKB: 10,
        maxKB: 48,
        dpi: 200,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "Clean 3.5×4.5 cm passport photo, strictly under 50 KB.",
      },
      {
        id: "uppsc-signature",
        label: "UPPSC Signature (3.5×1.5 cm, 5–50 KB)",
        kind: "signature",
        widthPx: 350,
        heightPx: 150,
        physicalSize: "3.5 cm × 1.5 cm",
        minKB: 8,
        maxKB: 48,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Clean white background, 3.5×1.5 cm ratio, under 50 KB.",
      },
    ],
    faqs: [
      {
        question: "What is the UPPSC OTR photo and signature size?",
        answer: "Both Photo (3.5×4.5 cm) and Signature (3.5×1.5 cm) must be JPEG format under 50 KB.",
      },
      {
        question: "Does this work for UPPSC RO/ARO and UPSSSC PET?",
        answer: "Yes! UPPSC OTR, RO/ARO, and UPSSSC PET all accept 3.5×4.5 cm and 3.5×1.5 cm under 50 KB.",
      },
      {
        question: "How do I clean grey paper shadows from my signature?",
        answer: "Keep Signature Cleaner toggled ON — it turns grey indoor paper into pure white automatically.",
      },
      {
        question: "Is it safe for OTR documents?",
        answer: "100% safe — runs purely inside your browser with zero uploads.",
      },
      {
        question: "Is it free?",
        answer: "Completely free with no watermarks.",
      },
    ],
    relatedSlugs: [
      "up-police-photo-resizer",
      "bpsc-photo-signature-resizer",
      "upsc-photo-signature-resizer",
      "ssc-cgl-photo-signature-resizer",
    ],
  },
  {
    slug: "bihar-police-photo-resizer",
    shortName: "Bihar Police / SI",
    fullName: "CSBC Bihar Police Constable & BPSSC Daroga (SI) Photo & Sign Resizer",
    authority: "CSBC / BPSSC Bihar",
    category: "State PSC & Police",
    badgeText: "20–50 KB & 10–25 KB",
    metaTitle: "Bihar Police Constable & Daroga (SI) Photo & Hindi/English Signature Resizer",
    metaDescription:
      "Resize CSBC Bihar Police & BPSSC SI photo (3.5×4.5 cm, under 25–50 KB) and Hindi & English signatures (under 25 KB) cleanly online for free.",
    keywords: [
      "bihar police photo resize under 25kb",
      "bpssc bihar si hindi english signature size",
      "csbc photo signature converter",
    ],
    heroSubtitle:
      "One-click CSBC Bihar Police & BPSSC Daroga photo (white background) + crisp Hindi & English signature resizer.",
    officialNotes: [
      "Bihar Police (CSBC/BPSSC) requires a recent color photo on a plain white background (under 25 KB for some CSBC forms, 20–50 KB for BPSSC).",
      "Both Hindi and English signatures are required separately in black/blue ink on white paper (under 25 KB).",
    ],
    rejectionReasons: [
      "Colored or blurred background instead of white.",
      "Swapping Hindi and English signature files or exceeding 25 KB.",
    ],
    presets: [
      {
        id: "bihar-police-photo-25",
        label: "Bihar Police Photo (20–25 KB Safe for All)",
        kind: "photo",
        widthPx: 276,
        heightPx: 354,
        physicalSize: "3.5 cm × 4.5 cm",
        minKB: 15,
        maxKB: 24.5,
        dpi: 200,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "15–24.5 KB passes both <25 KB CSBC and <50 KB BPSSC portals!",
      },
      {
        id: "bihar-police-sign",
        label: "Bihar Police Hindi / English Sign (<25 KB)",
        kind: "signature",
        widthPx: 300,
        heightPx: 120,
        physicalSize: "300 × 120 px",
        minKB: 8,
        maxKB: 24,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Pure white paper background, black ink boost, under 25 KB.",
      },
    ],
    faqs: [
      {
        question: "What is the CSBC Bihar Police photo KB limit?",
        answer: "CSBC notifications typically require under 25 KB JPEG with white background (BPSSC allows up to 50 KB). Our preset targets 15–24.5 KB so both accept it.",
      },
      {
        question: "Do I need both Hindi and English signatures?",
        answer: "Yes, Bihar Police forms require separate JPEG uploads for Hindi and English signatures.",
      },
      {
        question: "Can I resize on mobile?",
        answer: "Yes, designed mobile-first for fast form filling.",
      },
      {
        question: "Is my photo uploaded to any server?",
        answer: "No, 100% local in your browser.",
      },
      {
        question: "Is it free?",
        answer: "Completely free.",
      },
    ],
    relatedSlugs: [
      "bpsc-photo-signature-resizer",
      "up-police-photo-resizer",
      "ssc-gd-photo-signature-resizer",
      "rrb-ntpc-signature-resizer",
    ],
  },
  {
    slug: "up-police-photo-resizer",
    shortName: "UP Police / SI",
    fullName: "UPPRPB UP Police Constable & SI Photo & Signature Resizer",
    authority: "UPPRPB (uppbpb.gov.in)",
    category: "State PSC & Police",
    badgeText: "20–50 KB & 5–20 KB",
    metaTitle: "UP Police Constable & SI Photo (20–50 KB) & Signature (5–20 KB) Resizer",
    metaDescription:
      "Resize UPPRPB UP Police Constable & SI photo (3.5×4.5 cm, 20–50 KB) and signature (3.5×1.5 cm, 5–20 KB) with pure white background free online.",
    keywords: [
      "up police photo resize 20 to 50 kb",
      "up police signature 5 to 20 kb",
      "upprpb photo converter online",
    ],
    heroSubtitle:
      "Exact UPPRPB UP Police photo (20–50 KB, 3.5×4.5 cm) and signature (5–20 KB, 3.5×1.5 cm) resizer — zero upload, instant download.",
    officialNotes: [
      "UP Police Photo: 3.5 cm × 4.5 cm, 20 KB to 50 KB JPEG, white or light grey background, 70% face visible.",
      "UP Police Signature: 3.5 cm × 1.5 cm, 5 KB to 20 KB JPEG, black ink on white paper.",
    ],
    rejectionReasons: [
      "Signature above 20 KB or faint ink on grey paper.",
      "Photo below 20 KB or wearing dark glasses/cap.",
    ],
    presets: [
      {
        id: "up-police-photo",
        label: "UP Police Photo (20–50 KB)",
        kind: "photo",
        widthPx: 350,
        heightPx: 450,
        physicalSize: "3.5 cm × 4.5 cm",
        minKB: 21,
        maxKB: 48,
        dpi: 200,
        format: "image/jpeg",
        showFaceGuide: true,
        note: "Exact 3.5×4.5 cm, guaranteed 20–50 KB JPEG.",
      },
      {
        id: "up-police-sign",
        label: "UP Police Signature (5–20 KB)",
        kind: "signature",
        widthPx: 350,
        heightPx: 150,
        physicalSize: "3.5 cm × 1.5 cm",
        minKB: 7,
        maxKB: 19,
        dpi: 200,
        format: "image/jpeg",
        suggestSignatureClean: true,
        note: "Clean black ink on white paper, 5–20 KB JPEG.",
      },
    ],
    faqs: [
      {
        question: "What is the UP Police Constable photo and signature size?",
        answer: "Photo: 20–50 KB (3.5×4.5 cm), Signature: 5–20 KB (3.5×1.5 cm), both JPEG.",
      },
      {
        question: "Does this also work for UP Police SI and Computer Operator?",
        answer: "Yes, UPPRPB uses the same photo and signature specifications across vacancies.",
      },
      {
        question: "Can I check my UP Police age limit?",
        answer: "Yes! Use our Exam Age Calculator with OBC/SC/ST relaxation.",
      },
      {
        question: "Are my photos uploaded to any server?",
        answer: "Never — 100% browser-only.",
      },
      {
        question: "Is it free?",
        answer: "100% free with unlimited downloads.",
      },
    ],
    relatedSlugs: [
      "uppsc-photo-resizer",
      "ssc-gd-photo-signature-resizer",
      "bihar-police-photo-resizer",
      "ssc-cgl-photo-signature-resizer",
    ],
  },
];

export const EXAM_SPECS_MAP = new Map<string, ExamSpec>(
  EXAM_SPECS.map((spec) => [spec.slug, spec])
);

export function getExamBySlug(slug: string): ExamSpec | undefined {
  return EXAM_SPECS_MAP.get(slug);
}

export const POPULAR_EXAMS = EXAM_SPECS.filter((e) => e.popular);

export const EXAM_CATEGORIES: ExamCategory[] = [
  "Central Govt",
  "PAN & Passport",
  "Medical & Engg",
  "Banking & Railway",
  "State PSC & Police",
  "Teaching & PG",
];
