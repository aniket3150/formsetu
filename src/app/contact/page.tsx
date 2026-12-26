import type { Metadata } from "next";
import { Mail, MessageSquare, Sparkles } from "lucide-react";
import { SITE_CONFIG, absoluteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact FormSetu — Request a New Exam Preset or Report Spec Update",
  description:
    "Contact the FormSetu team to request a new Indian government exam photo/signature preset, report a notification spec update, or ask a question.",
  alternates: { canonical: absoluteUrl("/contact/") },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        Contact FormSetu
      </h1>
      <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
        Need a new state exam preset added, noticed a newly updated KB/DPI rule in an official
        notification, or want to partner with us? Reach out directly:
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <Mail className="h-6 w-6 text-orange-600" />
          <h2 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
            Email Support
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            For exam spec corrections, bug reports, or sponsorships:
          </p>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="mt-3 inline-block font-mono text-sm font-bold text-orange-600 hover:underline"
          >
            {SITE_CONFIG.email}
          </a>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <Sparkles className="h-6 w-6 text-orange-600" />
          <h2 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
            Request an Exam Preset
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Send us the Exam Name + Official Notification PDF link and we will add a dedicated
            preset with exact pixels, KB range, and DPI within 24 hours.
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#FAF9F6] p-5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
        <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
        <span>
          Please do not email us your personal Aadhaar, PAN, or passport photographs — remember all
          FormSetu tools run 100% privately inside your browser with no human involvement needed.
        </span>
      </div>
    </div>
  );
}
