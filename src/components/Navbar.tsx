"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Menu,
  X,
  ShieldCheck,
  Image as ImageIcon,
  PenTool,
  FileText,
  Calculator,
  BookOpen,
  Calendar,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "/tools/image-resizer/", label: "Photo Resizer", icon: ImageIcon },
  { href: "/tools/signature-cleaner/", label: "Signature Cleaner", icon: PenTool },
  { href: "/tools/name-date-photo/", label: "Name & Date", icon: Calendar },
  { href: "/tools/pdf-tools/", label: "PDF Studio", icon: FileText },
  { href: "/tools/age-calculator/", label: "Calculators", icon: Calculator },
  { href: "/guides/", label: "Guides", icon: BookOpen },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[#FAF9F6]/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0B1120]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm ring-1 ring-slate-900/10 transition group-hover:bg-orange-600 dark:bg-orange-600 dark:group-hover:bg-orange-500">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect x="3" y="4" width="18" height="16" rx="3" />
              <path d="M7 15c1.5-3 3.5-4.5 5-4.5s3.5 1.5 5 4.5" strokeLinecap="round" />
              <circle cx="12" cy="8.5" r="1.5" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              Form<span className="text-orange-600 dark:text-orange-500">Setu</span>
            </span>
            <span className="text-[10px] font-medium tracking-wide text-slate-500 dark:text-slate-400">
              INDIAN FORM STUDIO
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href === "/tools/age-calculator/" &&
                (pathname?.startsWith("/tools/salary-calculator") ||
                  pathname?.startsWith("/tools/cgpa-calculator")));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-400"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 sm:inline-flex dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>100% On-Device</span>
          </div>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="grid grid-cols-1 gap-1.5">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-orange-50 hover:text-orange-700 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-orange-400"
                >
                  <Icon className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
              <Link
                href="/tools/salary-calculator/"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-slate-100 px-3 py-2 text-center text-xs font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                Salary Calculator
              </Link>
              <Link
                href="/tools/cgpa-calculator/"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-slate-100 px-3 py-2 text-center text-xs font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                CGPA to %
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
