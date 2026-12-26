export interface GuideArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  updatedAt: string;
  excerpt: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  relatedToolHref: string;
  relatedToolLabel: string;
}

export const GUIDES: GuideArticle[] = [
  {
    slug: "indian-govt-exam-photo-signature-size-chart-2026",
    title: "Complete 2026 Indian Govt Exam Photo & Signature Size Chart (SSC, UPSC, NEET, IBPS, RRB, PAN)",
    metaTitle: "2026 Govt Exam Photo & Signature Size Chart (KB, Pixels & DPI) — FormSetu",
    metaDescription:
      "Master reference table of official 2026 photo, signature, thumb impression & declaration sizes (KB, pixels, cm & DPI) for SSC, UPSC, NEET, JEE, RRB, IBPS, SBI & PAN Card.",
    category: "Master Reference",
    readTime: "5 min read",
    updatedAt: "2026-12-20",
    excerpt:
      "Bookmark this updated 2026 cheat-sheet of exact KB, pixel dimensions, DPI requirements, and live-photo rules across India's 20+ biggest exam & government portals.",
    sections: [
      {
        heading: "Why Online Application Portals Reject Valid-Looking Photos",
        paragraphs: [
          "Indian government portals (SSC, UPSC, NTA, IBPS, RRB, UTIITSL, Protean NSDL) use strict automated server validators before saving your form. Even a 1 KB overshoot, a file under the minimum KB floor, or a missing 300/600 DPI header causes an instant rejection.",
          "Most free resizers online only shrink files below a maximum KB ceiling. They ignore minimum KB rules (like RRB's 30–49 KB or IBPS's 10–20 KB signature floor) and strip DPI metadata down to 72/96 DPI — breaking UTIITSL PAN uploads every time.",
        ],
      },
      {
        heading: "5 Golden Rules That Prevent 99% of Form Rejections",
        paragraphs: [
          "Before clicking Final Submit on any Indian recruitment or government portal, verify these five non-negotiable standards:",
        ],
        bullets: [
          "Never sign in ALL CAPS (BLOCK letters): SSC, RRB, IBPS, and SBI explicitly reject capital-letter signatures.",
          "Always use pure white unlined paper + black ink: Phone shadows create grey paper that automated validators and admit-card printers mangle.",
          "Respect BOTH Min KB and Max KB: If IBPS asks for 10–20 KB, an 8 KB file fails just like a 22 KB file.",
          "Check DPI for PAN & Passport portals: UTIITSL strictly requires 300 DPI (Photo) and 600 DPI (Signature); Protean NSDL requires 200 DPI.",
          "Include Name & Date of Photo (DOP) when mandated: UPSC OTR and NTA NEET UG require a crisp white bottom banner with your name and photo capture date.",
        ],
      },
      {
        heading: "Live Photo Capture vs Uploaded Photo in 2026",
        paragraphs: [
          "Portals including SSC (ssc.gov.in), RRB (rrbapply.gov.in), and IBPS/UPSC have rolled out live webcam or mobile camera capture to prevent impersonation. Stand facing natural daylight in front of a plain light wall, remove caps and spectacles, and keep your eyes level with the camera.",
          "Even on live-photo portals, you still must upload compliant JPEG signatures, thumb impressions, handwritten declarations, and PDF certificates — all of which FormSetu prepares locally in seconds.",
        ],
      },
    ],
    relatedToolHref: "/exam/ssc-cgl-photo-signature-resizer/",
    relatedToolLabel: "Open Official Exam Resizer",
  },
  {
    slug: "fix-utiitsl-pan-card-300-dpi-600-dpi-upload-error",
    title: "How to Fix UTIITSL PAN Card '300 DPI / 600 DPI' & '213×213 px' Upload Error",
    metaTitle: "Fix UTIITSL PAN Card 300 DPI & 600 DPI Photo/Signature Upload Error",
    metaDescription:
      "Step-by-step fix for UTIITSL PAN card portal errors: 'Photo must be 213×213 px at 300 DPI under 30 KB' and 'Signature must be 600 DPI under 60 KB' — free without Photoshop.",
    category: "PAN Card Fix",
    readTime: "3 min read",
    updatedAt: "2026-12-22",
    excerpt:
      "Getting the frustrating 'DPI must be 300/600' error on pan.utiitsl.com? Learn why normal online resizers fail and how real JFIF DPI header patching fixes it in 10 seconds.",
    sections: [
      {
        heading: "Why Normal Online Resizers Fail on UTIITSL",
        paragraphs: [
          "When you crop or compress an image using a phone gallery or basic web tool, the browser's default canvas encoder writes a standard 72 DPI or 96 DPI JPEG header. Even if your dimensions are exactly 213 × 213 pixels and file size is 24 KB, UTIITSL reads the JFIF APP0 header bytes and rejects the file because the DPI tag does not say 300 (for Photo) or 600 (for Signature).",
        ],
      },
      {
        heading: "Exact UTIITSL vs Protean NSDL Specifications",
        paragraphs: [
          "Make sure you choose the right portal preset before resizing — UTIITSL and Protean NSDL have completely different pixel and DPI requirements:",
        ],
        bullets: [
          "UTIITSL Photo: 213 × 213 pixels (strict 1:1 square), 300 DPI, under 30 KB, color JPEG.",
          "UTIITSL Signature: 400 × 200 pixels, 600 DPI, under 60 KB, black & white / black ink JPEG.",
          "Protean NSDL Photo: 2.5 cm × 3.5 cm, 200 DPI, under 50 KB, color JPEG.",
          "Protean NSDL Signature: 4.5 cm × 2.0 cm, 200 DPI, under 50 KB, JPEG.",
        ],
      },
      {
        heading: "How FormSetu Fixes It Without Photoshop",
        paragraphs: [
          "FormSetu includes a built-in binary JFIF APP0 patcher directly in your browser. After sizing your photo to 213 × 213 px and compressing it under 30 KB, it writes the exact big-endian 300 DPI (or 600 DPI) density bytes into the JPEG header — then reads the bytes back to verify compliance before you download.",
        ],
      },
    ],
    relatedToolHref: "/exam/pan-card-utiitsl-photo-resizer/",
    relatedToolLabel: "Launch UTIITSL 300/600 DPI Resizer",
  },
  {
    slug: "make-signature-white-background-for-govt-forms",
    title: "How to Make Your Signature Pure White Background from a Phone Photo (No App Needed)",
    metaTitle: "Make Signature Pure White Background Online for SSC, IBPS, UPSC & RRB",
    metaDescription:
      "Turn a dark, shadowed phone photo of your signature into a crisp #FFFFFF pure white background JPEG with sharp black ink — free, instant & 100% private.",
    category: "Signature Tips",
    readTime: "3 min read",
    updatedAt: "2026-12-24",
    excerpt:
      "Stop paying cyber cafes ₹50 just to scan your signature. Learn how to capture and clean a phone photo into a scanner-grade pure white JPEG in 15 seconds.",
    sections: [
      {
        heading: "Why Phone Photos of Signatures Look Grey or Yellow",
        paragraphs: [
          "Indoor LED bulbs and phone shadows trick your smartphone camera's auto-exposure into rendering white paper as muddy grey (#C8C5BC) or warm yellow. When compressed to 10–20 KB for SSC or IBPS, those grey tones turn into ugly blocky artifacts that cause blurry admit cards or outright form rejection.",
        ],
      },
      {
        heading: "3 Tips Before Snapping Your Signature on Mobile",
        paragraphs: [
          "Follow these quick physical capture tips before running FormSetu's Signature Cleaner:",
        ],
        bullets: [
          "Use a thick black gel or ballpoint pen on plain unlined A4 white paper (avoid ruled notebook pages if possible).",
          "Place the paper near a bright window or lamp so your phone doesn't cast a harsh dark shadow directly over the ink.",
          "Hold your phone straight overhead (parallel to the paper) so the signature isn't skewed in perspective.",
        ],
      },
      {
        heading: "Instant Adaptive Background Cleaning in Browser",
        paragraphs: [
          "Upload your phone snap to FormSetu's Signature Cleaner. Our adaptive luminance algorithm automatically detects the paper tone, lifts shadows and paper grain to pure #FFFFFF white with smooth anti-aliased edges, and deepens your pen strokes to crisp black ink — all while sizing to your exact exam KB target.",
        ],
      },
    ],
    relatedToolHref: "/tools/signature-cleaner/",
    relatedToolLabel: "Open Signature Background Cleaner",
  },
];

export const GUIDES_MAP = new Map<string, GuideArticle>(
  GUIDES.map((g) => [g.slug, g])
);
