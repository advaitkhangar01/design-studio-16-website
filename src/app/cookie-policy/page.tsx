import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { CookiePreferencesPanel } from "@/components/legal/CookiePreferencesPanel";
import { LEGAL_META, type TocItem } from "@/data/legal";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Cookie Policy for Design Studio 16 detailing essential storage, optional cookie categories, third-party embeds, durations, browser management, and interactive consent preferences.",
  alternates: { canonical: "/cookie-policy" },
  openGraph: {
    title: "Cookie Policy | DESIGN STUDIO 16",
    description:
      "How Design Studio 16 handles cookies, local storage, third-party embeds, and consent preferences.",
    url: `${LEGAL_META.websiteUrl}/cookie-policy`,
  },
};

const TOC: TocItem[] = [
  { id: "what-are-cookies", label: "What Are Cookies & Local Storage" },
  { id: "current-inventory", label: "Current Website Inventory" },
  { id: "categories", label: "Cookie Categories Explained" },
  { id: "third-party-cookies", label: "Third-Party Cookies & Embeds" },
  { id: "duration", label: "Cookie & Storage Duration" },
  { id: "preferences", label: "Manage Your Preferences" },
  { id: "browser-controls", label: "Browser-Level Management" },
  { id: "withdrawal", label: "Withdrawal of Consent" },
  { id: "updates", label: "Updates to This Policy" },
];

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      currentSlug="cookie-policy"
      code="L-03"
      title="Cookie Policy"
      subtitle="Clear information about cookies, local storage, third-party embeds, and your consent preferences on designstudio16.co.in. Optional categories are never preselected."
      readTime="5 min read"
      toc={TOC}
    >
      <div className="ds16-legal-callout">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#DF6A34]">
          Summary of Current Behaviour
        </p>
        <p className="mt-2">
          As verified in our codebase on <strong>{LEGAL_META.lastUpdated}</strong>, this Next.js
          website does <strong>not</strong> set advertising cookies, social-media tracking pixels,
          or server-side analytics cookies. Only strictly necessary{" "}
          <span className="font-mono text-sm">localStorage</span> is used to remember your privacy
          preferences. The third-party Google Maps iframe on <span className="font-mono text-sm">/contact</span>{" "}
          may set its own cookies when loaded.
        </p>
      </div>

      <section id="what-are-cookies">
        <h2>1. What Are Cookies &amp; Local Storage?</h2>
        <p>
          Cookies are small text files placed on your device by a website or embedded third-party
          service to remember settings, maintain session security, or measure usage. Similar
          browser technologies—such as <span className="font-mono text-sm">localStorage</span> and{" "}
          <span className="font-mono text-sm">sessionStorage</span>—store small key-value entries
          directly inside your browser.
        </p>
      </section>

      <section id="current-inventory">
        <h2>2. Current Website Cookie &amp; Storage Inventory</h2>
        <div className="ds16-legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name / Mechanism</th>
                <th>Provider</th>
                <th>Category</th>
                <th>Purpose</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-mono text-xs text-[#0B0B0D]">ds16_cookie_consent</td>
                <td>Design Studio 16 (first-party localStorage)</td>
                <td>Essential</td>
                <td>Stores your cookie consent decision, version, consent ID, and timestamp so you are not prompted repeatedly.</td>
                <td>Persistent until cleared or policy version changes</td>
              </tr>
              <tr>
                <td className="font-mono text-xs text-[#0B0B0D]">ds16:track (CustomEvent)</td>
                <td>Design Studio 16 (in-memory browser event)</td>
                <td>None (not stored)</td>
                <td>Dispatches local UI interaction events in memory only; no cookie is written and no data is transmitted externally.</td>
                <td>Transient (not persisted)</td>
              </tr>
              <tr>
                <td className="font-mono text-xs text-[#0B0B0D]">Google Maps embed cookies</td>
                <td>Google LLC (third-party iframe on /contact)</td>
                <td>Third-Party / Functional</td>
                <td>Used by Google Maps to render map tiles, detect region, and apply Google&apos;s security/preference controls.</td>
                <td>Controlled by Google (session to multi-month)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="categories">
        <h2>3. Cookie Categories Explained</h2>
        <h3>3.1 Essential / Strictly Necessary</h3>
        <p>
          Required for core website functionality and remembering your privacy consent choices.
          Because these are strictly necessary, they remain active and do not require opt-in
          consent.
        </p>
        <h3>3.2 Functional Cookies</h3>
        <p>
          Enable optional enhanced features and embedded third-party conveniences (such as
          interactive maps). Off by default in our preference centre.
        </p>
        <h3>3.3 Analytics Cookies</h3>
        <p>
          Help measure aggregate visits, popular pages, and performance diagnostics so a website
          can be improved. <strong>Currently inactive</strong> on Design Studio 16. If an external
          analytics provider is added later, it will require explicit opt-in consent where
          applicable and this policy will be updated beforehand.
        </p>
        <h3>3.4 Marketing &amp; Advertising Cookies</h3>
        <p>
          Track visitors across websites to deliver targeted advertisements or remarketing
          campaigns. <strong>Not used</strong> by Design Studio 16. Off by default and never
          preselected.
        </p>
      </section>

      <section id="third-party-cookies">
        <h2>4. Third-Party Cookies &amp; External Embeds</h2>
        <p>
          When you visit <Link href="/contact">/contact</Link>, an embedded Google Maps iframe is
          loaded to display our Khamla, Nagpur office location. Google LLC may process your IP
          address, browser metadata, and set its own cookies directly under Google&apos;s Privacy
          Policy and Cookie Policy. Similarly, clicking external links to WhatsApp, YouTube,
          Threads, or the CRM Client Portal directs you to third-party platforms outside our
          control.
        </p>
      </section>

      <section id="duration">
        <h2>5. Cookie &amp; Storage Duration</h2>
        <ul>
          <li>
            <strong>Session cookies:</strong> Expire automatically when you close your browser tab
            or window.
          </li>
          <li>
            <strong>Persistent storage:</strong> Remains until its expiry date or until you delete
            it via browser settings. Our first-party <span className="font-mono text-sm">ds16_cookie_consent</span>{" "}
            entry persists in <span className="font-mono text-sm">localStorage</span> until cleared
            or superseded by a new policy version.
          </li>
        </ul>
      </section>

      <section id="preferences">
        <h2>6. Manage Your Consent Preferences</h2>
        <p>
          Use the control panel below to view, update, or withdraw optional cookie preferences at
          any time. Optional categories are never preselected.
        </p>
        <CookiePreferencesPanel />
      </section>

      <section id="browser-controls">
        <h2>7. Browser-Level Cookie Management</h2>
        <p>
          In addition to our Preference Centre, most modern browsers allow you to inspect, block,
          or delete cookies and site storage via settings:
        </p>
        <ul>
          <li><strong>Google Chrome:</strong> Settings → Privacy and security → Third-party cookies / Site settings</li>
          <li><strong>Mozilla Firefox:</strong> Settings → Privacy &amp; Security → Cookies and Site Data</li>
          <li><strong>Microsoft Edge:</strong> Settings → Cookies and site permissions → Manage and delete cookies</li>
          <li><strong>Apple Safari:</strong> Settings → Privacy → Manage Website Data</li>
        </ul>
        <p>
          Please note that clearing browser storage will also remove your saved consent preference,
          causing the privacy banner to appear again on your next visit.
        </p>
      </section>

      <section id="withdrawal">
        <h2>8. Withdrawal of Consent</h2>
        <p>
          You may withdraw optional consent at any time using the &ldquo;Withdraw Optional
          Consent&rdquo; button above, via the &ldquo;Cookie Preferences&rdquo; link in the site
          footer, or by emailing{" "}
          <a href={`mailto:${LEGAL_META.email}`}>{LEGAL_META.email}</a>. Withdrawing consent stops
          any future consent-based optional processing and resets optional flags to{" "}
          <span className="font-mono text-sm">false</span>.
        </p>
      </section>

      <section id="updates">
        <h2>9. Updates to This Cookie Policy</h2>
        <p>
          If Design Studio 16 introduces new analytics, advertising, or functional cookies in the
          future, we will update this Cookie Policy, increment the consent version, and re-prompt
          visitors before activating optional trackers. For broader privacy details, read our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </section>
    </LegalPageLayout>
  );
}
