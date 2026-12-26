import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Cpu, Zap } from "lucide-react";
import { absoluteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About FormSetu — India's Privacy-First Exam Form Workbench",
  description:
    "Learn why we built FormSetu: a 100% browser-side, zero-upload utility suite helping Indian students, job applicants & CSC centers prepare portal-ready photos, signatures & PDFs.",
  alternates: { canonical: absoluteUrl("/about/") },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        About FormSetu
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
        Every year, crores of Indian students and citizens fill online forms for SSC, UPSC, NEET,
        JEE, Railway RRB, Banking IBPS/SBI, PAN Card (UTIITSL &amp; Protean NSDL), and Passport
        Seva. Yet most free online image resizers are cluttered, upload sensitive documents like
        Aadhaar and signatures to unknown servers, strip DPI headers down to 72 DPI, or compress
        signatures below portal minimums.
      </p>
      <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
        <strong className="text-slate-900 dark:text-white">FormSetu</strong> was engineered to
        solve every single one of those pain points permanently — completely free and 100% locally
        inside your browser.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            icon: ShieldCheck,
            title: "True Zero-Upload Privacy",
            desc: "Your photos, signatures, marksheets & Aadhaar PDFs are processed purely inside your device RAM.",
          },
          {
            icon: Cpu,
            title: "Real Binary Engineering",
            desc: "We patch genuine JFIF 200/300/600 DPI bytes and dual-bound KB ranges instead of rough guesswork.",
          },
          {
            icon: Zap,
            title: "Built for Mobile & CSCs",
            desc: "Fast loading on 4G mobile networks, Ctrl+V paste support, and instant 1-tap portal downloads.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <Icon className="h-6 w-6 text-orange-600" />
              <h2 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-[#FAF9F6] p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
        <strong className="text-slate-900 dark:text-white">Independence Notice:</strong> FormSetu
        is an independent public utility platform and is not affiliated with, endorsed by, or
        officially connected to SSC, UPSC, NTA, IBPS, RRB, SBI, UTIITSL, Protean eGov, or any
        Government of India ministry. Always double-check final specifications in your official exam
        notification.
      </div>

      <div className="mt-6">
        <Link
          href="/"
          className="inline-flex rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-orange-600 dark:bg-orange-600"
        >
          Start Using FormSetu Tools →
        </Link>
      </div>
    </div>
  );
}
