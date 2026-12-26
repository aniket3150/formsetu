import type { Metadata } from "next";
import { SITE_CONFIG, absoluteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "FormSetu Privacy Policy: 100% browser-side on-device image & PDF processing with zero server file uploads, plus transparent cookie and advertising disclosures.",
  alternates: { canonical: absoluteUrl("/privacy-policy/") },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        Privacy Policy
      </h1>
      <p className="mt-2 font-mono text-xs text-slate-500">Last Updated: December 26, 2026</p>

      <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
        <section>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            1. 100% On-Device Processing (Zero File Uploads)
          </h2>
          <p className="mt-2">
            At {SITE_CONFIG.name}, your privacy is built into our architecture. All photograph
            resizing, DPI metadata patching, signature background cleaning, Name &amp; Date strip
            rendering, PDF generation, PDF merging, and page splitting happen strictly inside your
            local web browser using HTML5 Canvas and client-side JavaScript.{" "}
            <strong>We do not upload, transmit, store, log, or view any file you select.</strong>
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            2. Local Preferences
          </h2>
          <p className="mt-2">
            We store only minimal interface preferences (such as your Light/Dark mode theme choice)
            in your browser&apos;s <code className="font-mono text-xs">localStorage</code>. No
            personal identity documents or calculator entries are sent to our servers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            3. Third-Party Advertising (Google AdSense) &amp; Analytics
          </h2>
          <p className="mt-2">
            To keep {SITE_CONFIG.name} 100% free for students and applicants, we may display
            non-intrusive advertisements served by third-party vendors, including Google AdSense,
            and collect anonymous aggregate traffic metrics (such as page views and device type) via
            analytics. Third-party vendors, including Google, use cookies to serve ads based on a
            user&apos;s prior visits to this website or other websites. You may opt out of
            personalized advertising by visiting Google Ads Settings (
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-orange-600 underline"
            >
              adssettings.google.com
            </a>
            ).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            4. Contact Us Regarding Privacy
          </h2>
          <p className="mt-2">
            If you have any questions about this Privacy Policy, email us at{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-orange-600 underline">
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
