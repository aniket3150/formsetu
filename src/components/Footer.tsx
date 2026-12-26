import Link from "next/link";
import { ShieldCheck, Lock } from "lucide-react";
import { EXAM_SPECS } from "@/data/exam-presets";

export function Footer() {
  const topExams = EXAM_SPECS.slice(0, 10);
  const moreExams = EXAM_SPECS.slice(10, 20);

  return (
    <footer className="mt-20 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-orange-600">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <rect x="3" y="4" width="18" height="16" rx="3" />
                  <path d="M7 15c1.5-3 3.5-4.5 5-4.5s3.5 1.5 5 4.5" strokeLinecap="round" />
                  <circle cx="12" cy="8.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                Form<span className="text-orange-600 dark:text-orange-500">Setu</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              India&apos;s fastest privacy-first online workbench for government exam photos, signatures,
              real 200/300/600 DPI PAN resizing, compressed certificate PDFs, and eligibility calculators.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span>Zero Server Uploads — Your files stay strictly in your browser.</span>
            </div>
          </div>

          {/* Core Tools & Calculators */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Tools &amp; Calculators
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><Link href="/tools/image-resizer/" className="hover:text-orange-600">Universal KB &amp; DPI Resizer</Link></li>
              <li><Link href="/tools/signature-cleaner/" className="hover:text-orange-600">Signature White Cleaner</Link></li>
              <li><Link href="/tools/name-date-photo/" className="hover:text-orange-600">Name &amp; Date on Photo</Link></li>
              <li><Link href="/tools/pdf-tools/" className="hover:text-orange-600">Exam PDF Studio</Link></li>
              <li><Link href="/tools/age-calculator/" className="hover:text-orange-600">Exam Age Eligibility</Link></li>
              <li><Link href="/tools/salary-calculator/" className="hover:text-orange-600">In-Hand Salary &amp; Tax</Link></li>
              <li><Link href="/tools/cgpa-calculator/" className="hover:text-orange-600">CGPA to Percentage</Link></li>
            </ul>
          </div>

          {/* Popular Exams */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Popular Exam Resizers
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-1.5 text-sm text-slate-600 dark:text-slate-400">
              {topExams.map((e) => (
                <li key={e.slug}>
                  <Link href={`/exam/${e.slug}/`} className="hover:text-orange-600">
                    {e.shortName} Resizer
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* State Exams & Legal */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              More Portals &amp; Guides
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm text-slate-600 dark:text-slate-400">
              {moreExams.map((e) => (
                <li key={e.slug}>
                  <Link href={`/exam/${e.slug}/`} className="hover:text-orange-600">
                    {e.shortName}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Link href="/guides/" className="hover:text-orange-600">Guides</Link>
                <Link href="/about/" className="hover:text-orange-600">About</Link>
                <Link href="/privacy-policy/" className="hover:text-orange-600">Privacy Policy</Link>
                <Link href="/terms/" className="hover:text-orange-600">Terms</Link>
                <Link href="/contact/" className="hover:text-orange-600">Contact</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} FormSetu. Built for Indian students, job seekers &amp; CSC operators.
          </p>
          <p className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            Independent utility — not affiliated with SSC, UPSC, NTA, IBPS, RRB, UTIITSL, or Govt. of India.
          </p>
        </div>
      </div>
    </footer>
  );
}
