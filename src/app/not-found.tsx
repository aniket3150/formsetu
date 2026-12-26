import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400">
        <Search className="h-7 w-7" />
      </div>
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
        Page Not Found (404)
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        The exam tool or guide you looked for may have moved. Use any of our free tools directly
        below:
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-orange-600 dark:bg-orange-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to FormSetu Home
        </Link>
        <Link
          href="/tools/image-resizer/"
          className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:border-orange-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          Universal KB Resizer
        </Link>
        <Link
          href="/tools/pdf-tools/"
          className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:border-orange-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          PDF Studio
        </Link>
      </div>
    </div>
  );
}
