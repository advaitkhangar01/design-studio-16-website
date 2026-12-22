import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { PrivacyRequestForm } from "@/components/legal/PrivacyRequestForm";
import { LEGAL_META, type TocItem } from "@/data/legal";

export const metadata: Metadata = {
  title: "Data Protection & Grievance Redressal",
  description:
    "Data Protection and Grievance Redressal portal for Design Studio 16: submit access, correction, erasure, consent withdrawal, or privacy complaints and review statutory escalation timelines.",
  alternates: { canonical: "/data-protection-and-grievance-redressal" },
  openGraph: {
    title: "Data Protection & Grievance Redressal | DESIGN STUDIO 16",
    description:
      "Exercise your privacy rights, withdraw consent, or submit a data protection grievance to Design Studio 16.",
    url: `${LEGAL_META.websiteUrl}/data-protection-and-grievance-redressal`,
  },
};

const TOC: TocItem[] = [
  { id: "dp-contact", label: "Data Protection Contact Details" },
  { id: "dpdp-readiness", label: "DPDP Phased Status & Honest Notice" },
  { id: "privacy-request", label: "Submit a Privacy Request or Grievance" },
  { id: "withdrawal", label: "Consent Withdrawal Procedure" },
  { id: "correction-erasure", label: "Correction & Deletion Requests" },
  { id: "process-timelines", label: "Acknowledgement & Resolution Timelines" },
  { id: "escalation", label: "Escalation & Regulatory Channels" },
  { id: "operational-controls", label: "Operational Compliance Measures" },
];

export default function DataProtectionAndGrievancePage() {
  return (
    <LegalPageLayout
      currentSlug="data-protection-and-grievance-redressal"
      code="L-07"
      title="Data Protection & Grievance Redressal"
      subtitle="Dedicated channel for privacy complaints, consent withdrawal, personal data access, correction, erasure requests, and transparent information on statutory escalation."
      readTime="7 min read"
      toc={TOC}
    >
      <section id="dp-contact">
        <h2>1. Data Protection &amp; Grievance Contact Details</h2>
        <p>
          In accordance with the transitional requirements of the{" "}
          <strong>Information Technology Act, 2000 &amp; SPDI Rules, 2011 (Rule 5(9))</strong>{" "}
          and in preparation for the <strong>DPDP Act, 2023 (Section 8(9) &amp; Section 13)</strong>{" "}
          substantive commencement on 13 May 2027, individuals may contact the studio regarding
          personal data handling or grievances using the details below:
        </p>
        <div className="ds16-legal-card">
          <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#77736E]">
                Organisation
              </dt>
              <dd className="mt-0.5 font-semibold text-[#0B0B0D]">
                {LEGAL_META.brandName}
              </dd>
              <dd className="text-xs text-[#77736E]">
                {LEGAL_META.placeholders.legalEntityName}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#77736E]">
                Officer / Designation
              </dt>
              <dd className="mt-0.5 font-medium text-[#0B0B0D]">
                {LEGAL_META.placeholders.grievanceOfficerName}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#77736E]">
                Verified Contact Email
              </dt>
              <dd className="mt-0.5">
                <a href={`mailto:${LEGAL_META.email}`}>{LEGAL_META.email}</a>
              </dd>
              <dd className="text-xs text-[#77736E]">
                {LEGAL_META.placeholders.privacyEmail}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#77736E]">
                Telephone
              </dt>
              <dd className="mt-0.5">
                <a href={LEGAL_META.phoneHref}>{LEGAL_META.phoneDisplay}</a>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#77736E]">
                Postal Address
              </dt>
              <dd className="mt-0.5 text-[#242424]">
                {LEGAL_META.addressFull} · {LEGAL_META.placeholders.pinCode}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="dpdp-readiness">
        <h2>2. DPDP Act &amp; Rules Phased Status (As of 22 December 2026)</h2>
        <p>
          <strong>Important Honesty Statement:</strong> Publishing this page and the accompanying
          policies does <strong>not</strong> make {LEGAL_META.brandName} automatically &ldquo;fully
          DPDP compliant.&rdquo; Compliance requires ongoing internal operational controls,
          staff practices, vendor contracts, and security safeguards.
        </p>
        <div className="ds16-legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Phase</th>
                <th>Commencement Date</th>
                <th>Key Provisions</th>
                <th>Status (Dec 2026)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-medium text-[#0B0B0D]">Phase 1</td>
                <td>13 November 2025</td>
                <td>Definitions (Rule 2); establishment &amp; digital office of the Data Protection Board of India (Rules 17–21; Act ss. 18–26, 35, 38–43).</td>
                <td className="font-mono text-xs text-[#DF6A34]">IN FORCE</td>
              </tr>
              <tr>
                <td className="font-medium text-[#0B0B0D]">Phase 2</td>
                <td>13 November 2026</td>
                <td>Consent Manager registration &amp; operational duties (Rule 4 &amp; First Schedule; Act ss. 6(9), 27(1)(d)).</td>
                <td className="font-mono text-xs text-[#DF6A34]">IN FORCE</td>
              </tr>
              <tr>
                <td className="font-medium text-[#0B0B0D]">Phase 3</td>
                <td>13 May 2027</td>
                <td>Core Data Fiduciary obligations, standalone notices (Rule 3), consent standards, Data Principal rights, 72-hour breach reporting (Rule 7), children&apos;s data (Rule 10), cross-border rules (Rule 15), penalties, and omission of IT Act s. 43A.</td>
                <td className="font-mono text-xs text-[#77736E]">SCHEDULED</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="privacy-request">
        <h2>3. Submit a Privacy Request or Grievance</h2>
        <p>
          Use the form below to submit a verifiable request for data access, correction, erasure,
          consent withdrawal, nomination (applicable once Section 14 commences), or a privacy
          grievance. Each submission generates a unique tracking reference (
          <span className="font-mono text-sm">DS16-PR-XXXXXX</span>).
        </p>
        <PrivacyRequestForm />
      </section>

      <section id="withdrawal">
        <h2>4. Consent Withdrawal Procedure</h2>
        <ul>
          <li>
            <strong>Cookie / Browser Consent:</strong> Open our{" "}
            <Link href="/cookie-policy#preferences">Cookie Preferences Centre</Link> (or click
            &ldquo;Cookie Preferences&rdquo; in the footer) and select{" "}
            <em>Withdraw Optional Consent</em>. Changes apply immediately in your browser.
          </li>
          <li>
            <strong>Optional Marketing / Enquiry Communications:</strong> Select{" "}
            <em>Withdrawal of Consent</em> in the form above or email{" "}
            <a href={`mailto:${LEGAL_META.email}`}>{LEGAL_META.email}</a> quoting your enquiry
            reference ID (if available).
          </li>
        </ul>
      </section>

      <section id="correction-erasure">
        <h2>5. Personal Data Correction &amp; Deletion Requests</h2>
        <p>
          When submitting a correction or deletion request, please provide enough context (such as
          your email/phone used during enquiry and reference ID) so we can locate the record and
          reasonably verify your identity before disclosing or modifying data.
        </p>
        <p>
          Please note that deletion requests may be subject to statutory retention obligations
          (for example, tax invoices, executed contracts, or legal dispute records) that prohibit
          immediate erasure.
        </p>
      </section>

      <section id="process-timelines">
        <h2>6. Complaint Acknowledgement &amp; Resolution Timelines</h2>
        <div className="ds16-legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Stage</th>
                <th>Target Timeline</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-medium text-[#0B0B0D]">Acknowledgement</td>
                <td>Within 48 hours (target)</td>
                <td>Written confirmation with your tracking reference number (<span className="font-mono text-xs">DS16-PR-XXXXXX</span>).</td>
              </tr>
              <tr>
                <td className="font-medium text-[#0B0B0D]">Verification &amp; Review</td>
                <td>Within 7 working days</td>
                <td>Reasonable identity verification and audit of relevant enquiry or project records.</td>
              </tr>
              <tr>
                <td className="font-medium text-[#0B0B0D]">Resolution (Current / SPDI Rules)</td>
                <td>Within 30 days of receipt</td>
                <td>Written response stating action taken (correction, erasure, consent withdrawal, or explanation) in line with IT SPDI Rules, 2011 Rule 5(9).</td>
              </tr>
              <tr>
                <td className="font-medium text-[#0B0B0D]">Future DPDP Timeline</td>
                <td>Within statutory period (max 90 days under DPDP Rules, 2025 — target 30 days)</td>
                <td>Once Phase 3 commences on 13 May 2027, grievances will be resolved within the statutory ceiling prescribed under the DPDP Rules, 2025 while aiming for our shorter 30-day target.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="escalation">
        <h2>7. Escalation Mechanisms &amp; Regulatory Channels</h2>
        <p>
          If you are dissatisfied with our response or do not receive a resolution within the
          applicable timeline, you may:
        </p>
        <ol>
          <li>
            <strong>Internal Escalation:</strong> Reply to your grievance acknowledgement email
            with the subject line <span className="font-mono text-xs">ESCALATION — [Reference ID]</span>{" "}
            addressed directly to Principal Architect {LEGAL_META.principalArchitect}.
          </li>
          <li>
            <strong>Data Protection Board of India (DPBI):</strong> Once substantive Data
            Fiduciary and complaint-filing provisions commence on <strong>13 May 2027</strong>,
            Data Principals who have first exhausted the Data Fiduciary&apos;s grievance mechanism
            may lodge a complaint with the DPBI under Section 13(3) &amp; Section 27 of the DPDP
            Act, 2023.
          </li>
          <li>
            <strong>Other Statutory Forums:</strong> Individuals retain any applicable remedies
            available under the Information Technology Act, 2000 (adjudicating officers / courts)
            and, for eligible consumers, the Consumer Protection Act, 2019. If GDPR or UK GDPR
            applies, individuals may contact their local EEA supervisory authority or the UK
            Information Commissioner&apos;s Office (ICO).
          </li>
        </ol>
      </section>

      <section id="operational-controls">
        <h2>8. Notice Regarding Operational Compliance Controls</h2>
        <p>
          Website policies address transparency and user-facing intake only. Full organisational
          compliance also requires offline/backend measures including: formal designation of a
          Grievance Officer, written Data Processing Agreements (DPAs) with hosting/CRM/email
          vendors, automated retention/deletion enforcement, server-side encryption &amp; backup
          hardening, incident-response drills (including CERT-In / 72-hour DPBI breach playbooks),
          and periodic legal review before <strong>13 May 2027</strong>.
        </p>
      </section>
    </LegalPageLayout>
  );
}
