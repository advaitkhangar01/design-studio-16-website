import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import {
  LEGAL_META,
  REGULATORY_FRAMEWORK,
  THIRD_PARTY_SERVICES,
  type TocItem,
} from "@/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Design Studio 16 explaining personal data collection, processing purposes, DPDP Act 2023 & Rules 2025 phased readiness, IT Act SPDI transition, cookies, retention, security, and user rights.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy | DESIGN STUDIO 16",
    description:
      "How Design Studio 16 collects, uses, safeguards, retains, and handles personal data in India.",
    url: `${LEGAL_META.websiteUrl}/privacy-policy`,
  },
};

const TOC: TocItem[] = [
  { id: "overview", label: "Overview & Scope" },
  { id: "regulatory-status", label: "Applicable Laws & DPDP Status" },
  { id: "data-collected", label: "Information We Collect" },
  { id: "cookies", label: "Cookies & Local Storage" },
  { id: "purposes", label: "Purposes of Processing" },
  { id: "legal-grounds", label: "Legal Grounds & Conditions" },
  { id: "consent", label: "Consent Collection & Withdrawal" },
  { id: "sharing", label: "Data Sharing & Third Parties" },
  { id: "international", label: "International Data Transfers" },
  { id: "retention", label: "Data Retention & Deletion" },
  { id: "security", label: "Security Safeguards" },
  { id: "breach", label: "Personal Data Breach Management" },
  { id: "rights", label: "Your Privacy Rights" },
  { id: "children", label: "Children's Personal Data" },
  { id: "third-party-links", label: "Third-Party Website Links" },
  { id: "grievance", label: "Grievance Redressal" },
  { id: "updates", label: "Updates to This Policy" },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      currentSlug="privacy-policy"
      code="L-02"
      title="Privacy Policy"
      subtitle="A transparent account of what personal data Design Studio 16 collects through this website, why it is processed, how it is protected, and how you can exercise your rights."
      readTime="10 min read"
      toc={TOC}
    >
      <div className="ds16-legal-callout">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#DF6A34]">
          Regulatory Transition Notice (As of 22 December 2026)
        </p>
        <p className="mt-2">
          Publishing this Privacy Policy does <strong>not</strong> by itself establish full
          compliance with the Digital Personal Data Protection Act, 2023 (DPDP Act). Under MeitY
          Notification G.S.R. 846(E) (13 November 2025), India&apos;s DPDP framework follows a
          three-phase commencement timeline: DPBI provisions (13 November 2025) and Consent Manager
          rules (13 November 2026) are in force, while core Data Fiduciary obligations, mandatory
          notices, breach reporting, and penalties commence on <strong>13 May 2027</strong>. Until
          then, <strong>Section 43A of the IT Act, 2000</strong> and the{" "}
          <strong>SPDI Rules, 2011</strong> remain applicable alongside our proactive DPDP
          readiness measures.
        </p>
      </div>

      <section id="overview">
        <h2>1. Overview &amp; Scope</h2>
        <p>
          This Privacy Policy explains how <strong>{LEGAL_META.brandName}</strong> (led by{" "}
          {LEGAL_META.principalArchitect}, {LEGAL_META.addressFull}) handles personal information
          collected through <span className="font-mono text-sm">{LEGAL_META.websiteUrl}</span> and
          its direct enquiry or privacy-request channels.
        </p>
        <p>
          <strong>Data Fiduciary / Controller Identity:</strong>{" "}
          {LEGAL_META.placeholders.legalEntityName} · {LEGAL_META.placeholders.businessRegistration}
        </p>
        <p>
          This Policy applies to website visitors, prospective clients submitting enquiries, and
          individuals submitting privacy or grievance requests. Separate data-handling terms may
          apply to engaged clients using our external CRM Client Portal (
          <span className="font-mono text-sm">{LEGAL_META.crmPortalUrl}</span>) and to offline
          architectural project files governed by Client Service Agreements.
        </p>
      </section>

      <section id="regulatory-status">
        <h2>2. Applicable Laws &amp; Current Applicability Assessment</h2>
        <p>
          Not every Indian or international privacy law automatically applies to every website. The
          table below summarises applicability based on {LEGAL_META.brandName}&apos;s current
          operations (primarily India-focused architecture and design portfolio/enquiry site):
        </p>
        <div className="ds16-legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Legislation / Regulation</th>
                <th>Status (Dec 2026)</th>
                <th>Applicability</th>
                <th>Context for Design Studio 16</th>
              </tr>
            </thead>
            <tbody>
              {REGULATORY_FRAMEWORK.map((item) => (
                <tr key={item.instrument}>
                  <td className="font-medium text-[#0B0B0D]">{item.instrument}</td>
                  <td>{item.statusAsOfDec2026}</td>
                  <td>
                    <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#DF6A34]">
                      {item.applicability}
                    </span>
                  </td>
                  <td>{item.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="data-collected">
        <h2>3. Information We Collect</h2>
        <p>
          Based on the actual functionality of this website, we collect only limited categories of
          information:
        </p>
        <h3>3.1 Information You Voluntarily Provide</h3>
        <ul>
          <li>
            <strong>Project Enquiry Form (<span className="font-mono text-sm">/contact</span>):</strong>{" "}
            Full name, phone number or email address, selected project type, optional project
            location (city/neighbourhood), brief project description, optional marketing consent
            preference (unchecked by default), submission timestamp, and generated reference ID
            (e.g., <span className="font-mono text-sm">DS16-XXXXXX</span>).
          </li>
          <li>
            <strong>Privacy &amp; Grievance Request Form:</strong> Full name, email address,
            optional phone number, relationship to the studio, request category, request details,
            explicit consent confirmation, submission timestamp, and reference ID (e.g.,{" "}
            <span className="font-mono text-sm">DS16-PR-XXXXXX</span>).
          </li>
          <li>
            <strong>Direct Communications:</strong> Information you choose to share when calling{" "}
            {LEGAL_META.phoneDisplay}, emailing{" "}
            <a href={`mailto:${LEGAL_META.email}`}>{LEGAL_META.email}</a>, or messaging us via
            WhatsApp.
          </li>
        </ul>

        <h3>3.2 Business &amp; Project Information</h3>
        <p>
          If you progress beyond an initial website enquiry into a formal engagement, we may
          separately collect site details, title/ownership documents, plot surveys, municipal
          approval records, and invoicing details (such as PAN or GSTIN where legally required).
          Such project records are not collected through this public website form.
        </p>

        <h3>3.3 Technical Information, IP Addresses &amp; Server Logs</h3>
        <ul>
          <li>
            <strong>Rate-Limiting IP Check:</strong> Our enquiry and privacy-request API routes
            temporarily read the request IP address (<span className="font-mono text-sm">x-forwarded-for</span>)
            solely in server memory to prevent automated spam (maximum 5 requests per minute). The
            application itself does not write visitor IP addresses into its enquiry log files.
          </li>
          <li>
            <strong>Hosting Infrastructure Logs:</strong> Standard web hosting providers typically
            process IP addresses, browser user-agent, timestamp, and requested URLs for security,
            diagnostics, and uptime. Specific provider details:{" "}
            {LEGAL_META.placeholders.hostingProvider}.
          </li>
        </ul>

        <h3>3.4 Sensitive Personal Data</h3>
        <p>
          We do <strong>not</strong> intentionally collect sensitive personal data (such as
          passwords, financial account credentials, health/medical records, or biometric data)
          through this public website. Please do not enter such details in the enquiry or
          grievance text fields.
        </p>
      </section>

      <section id="cookies">
        <h2>4. Cookies &amp; Tracking Technologies</h2>
        <p>
          This Next.js website does <strong>not</strong> set advertising cookies, cross-site
          tracking pixels, or third-party analytics cookies by default. Local event tracking in the
          codebase (<span className="font-mono text-sm">ds16:track</span>) runs only inside the
          browser and is not transmitted to external analytics servers.
        </p>
        <p>
          We store your cookie preference choice in browser <span className="font-mono text-sm">localStorage</span>{" "}
          (essential storage only). Loading the embedded Google Map on <span className="font-mono text-sm">/contact</span>{" "}
          connects directly to Google LLC, which may set its own cookies or collect technical data.
          For full details and live controls, visit our{" "}
          <Link href="/cookie-policy">Cookie Policy</Link>.
        </p>
      </section>

      <section id="purposes">
        <h2>5. Purposes of Collecting Personal Information</h2>
        <ul>
          <li>To review, evaluate, and respond to your architectural, interior, urban design, or layout project enquiry.</li>
          <li>To schedule consultations and prepare preliminary proposals or quotations requested by you.</li>
          <li>To receive, verify, track, and resolve privacy requests, consent withdrawals, and grievances.</li>
          <li>To protect the website and its API endpoints from spam, abuse, and security threats.</li>
          <li>To comply with applicable statutory, tax, legal, or regulatory obligations.</li>
          <li>To send optional studio updates or marketing communications <strong>only</strong> where you have given separate, affirmative opt-in consent.</li>
        </ul>
      </section>

      <section id="legal-grounds">
        <h2>6. Legal Grounds &amp; Processing Conditions</h2>
        <p>
          Depending on the applicable legal regime and date of processing, we rely on the
          following lawful bases:
        </p>
        <ul>
          <li>
            <strong>DPDP Act, 2023 (phased commencement):</strong> Free, specific, informed,
            unconditional, and unambiguous consent (Section 6) for enquiry and optional marketing
            processing, and legitimate uses expressly permitted under Section 7 (such as
            voluntarily provided data for a stated purpose, or compliance with law).
          </li>
          <li>
            <strong>IT Act, 2000 &amp; SPDI Rules, 2011 (transition period):</strong> Published
            privacy policy, lawful purpose, data minimisation, and reasonable security practices
            prior to the omission of Section 43A on 13 May 2027.
          </li>
          <li>
            <strong>Where GDPR / UK GDPR applies (only if EEA/UK individuals are targeted):</strong>{" "}
            Pre-contractual steps requested by the data subject (Art. 6(1)(b)), explicit consent
            for optional marketing/cookies (Art. 6(1)(a)), legal obligation (Art. 6(1)(c)), or
            legitimate interests in site security (Art. 6(1)(f)).
          </li>
        </ul>
      </section>

      <section id="consent">
        <h2>7. Consent Collection &amp; Withdrawal</h2>
        <p>
          Where processing relies on consent, we present clear, standalone privacy notices and
          unchecked opt-in controls. Optional marketing consent is always kept separate from
          submitting a project enquiry.
        </p>
        <p>
          You may withdraw your consent at any time, with an ease comparable to giving it, by:
        </p>
        <ul>
          <li>Using the interactive <Link href="/cookie-policy">Cookie Preferences Centre</Link> for browser preferences;</li>
          <li>Submitting a withdrawal request via our <Link href="/data-protection-and-grievance-redressal#privacy-request">Data Protection &amp; Grievance Redressal</Link> form; or</li>
          <li>Emailing <a href={`mailto:${LEGAL_META.email}`}>{LEGAL_META.email}</a> with your name and reference ID.</li>
        </ul>
        <p>
          Withdrawal of consent does not affect the lawfulness of processing carried out prior to
          withdrawal, nor does it prevent processing strictly required by law or an active contract.
        </p>
      </section>

      <section id="sharing">
        <h2>8. Data Sharing, Hosting &amp; Third-Party Integrations</h2>
        <p>
          We do <strong>not</strong> sell, rent, or trade personal data. Personal information may be
          processed by or disclosed to the following categories of service providers only as
          necessary:
        </p>
        <div className="ds16-legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Service / Integration</th>
                <th>Purpose</th>
                <th>Data Processed</th>
                <th>Location / Status</th>
              </tr>
            </thead>
            <tbody>
              {THIRD_PARTY_SERVICES.map((svc) => (
                <tr key={svc.name}>
                  <td className="font-medium text-[#0B0B0D]">{svc.name}</td>
                  <td>{svc.purpose}</td>
                  <td>{svc.dataProcessed}</td>
                  <td>
                    <span className="block">{svc.location}</span>
                    <span className="font-mono text-[10px] uppercase text-[#77736E]">
                      {svc.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          We may also disclose personal information where required by court order, lawful
          government direction, statutory authority, or to establish or defend legal claims.
        </p>
      </section>

      <section id="international">
        <h2>9. International Data Transfers</h2>
        <p>
          {LEGAL_META.brandName} operates from Nagpur, Maharashtra, India. However, certain
          third-party infrastructure or linked platforms (such as Google Maps embeds, WhatsApp,
          YouTube, Threads, or cloud hosting providers) may store or process data on servers
          outside India. Hosting provider verification status:{" "}
          {LEGAL_META.placeholders.hostingProvider}.
        </p>
        <p>
          Under Section 16 of the DPDP Act, 2023 (commencing 13 May 2027), cross-border transfers
          of personal data outside India are permitted except to countries specifically restricted
          by the Central Government. If GDPR or UK GDPR applies to a specific engagement, we will
          evaluate appropriate transfer safeguards (such as Standard Contractual Clauses).
        </p>
      </section>

      <section id="retention">
        <h2>10. Data Retention &amp; Deletion</h2>
        <p>
          We retain personal data only for as long as reasonably necessary to fulfil the purpose
          for which it was collected, or as required by applicable law (for example, tax,
          accounting, limitation periods, or regulatory record-keeping).
        </p>
        <ul>
          <li>
            <strong>Website Enquiries (no active engagement):</strong> Target review/deletion
            within <strong>12 to 24 months</strong> of the last communication{" "}
            <em>[operational retention schedule to be formally adopted and automated by studio]</em>.
          </li>
          <li>
            <strong>Active &amp; Completed Client Projects:</strong> Retained for the duration of
            the engagement and applicable statutory limitation/tax periods under Indian law.
          </li>
          <li>
            <strong>Privacy &amp; Grievance Logs:</strong> Retained for compliance audit purposes
            for the duration required to demonstrate resolution and regulatory accountability.
          </li>
          <li>
            <strong>Browser Consent Preference:</strong> Stored locally in your browser until you
            clear site data or the policy version changes.
          </li>
        </ul>
      </section>

      <section id="security">
        <h2>11. Security Safeguards</h2>
        <p>
          In keeping with the IT Act, 2000 (Section 43A &amp; SPDI Rules, 2011) and our preparation
          for Section 8(5) of the DPDP Act, 2023, we apply reasonable technical and organisational
          measures, including:
        </p>
        <ul>
          <li>HTTPS/TLS encryption in transit (subject to production hosting configuration).</li>
          <li>Input validation, honeypot spam filtering, and IP-based rate limiting on API endpoints.</li>
          <li>Exclusion of <span className="font-mono text-sm">/api/</span> routes from search engine indexing via <span className="font-mono text-sm">robots.ts</span>.</li>
          <li>Access restricted to authorised studio personnel on a need-to-know basis.</li>
        </ul>
        <p>
          No electronic transmission or storage system can be guaranteed 100% secure. Additional
          operational controls (encryption at rest, automated backups, server access logs, and
          periodic security reviews) require verification at the production hosting level.
        </p>
      </section>

      <section id="breach">
        <h2>12. Personal Data Breach Management</h2>
        <p>
          In the event of a suspected or confirmed personal data breach affecting personal data
          controlled by {LEGAL_META.brandName}, we will initiate containment, assessment, and
          remediation steps in line with our internal incident response procedures.
        </p>
        <p>
          Where required by law—including mandatory reporting to <strong>CERT-In</strong> (where
          cybersecurity incident reporting directions apply) and, once commenced on{" "}
          <strong>13 May 2027</strong>, intimation to the{" "}
          <strong>Data Protection Board of India (DPBI)</strong> and affected Data Principals under
          Section 8(6) of the DPDP Act and Rule 7 of the DPDP Rules, 2025 (including the 72-hour
          detailed update timeline)—we will issue notifications within statutory deadlines.
        </p>
      </section>

      <section id="rights">
        <h2>13. Your Rights Under Applicable Privacy Legislation</h2>
        <p>
          Subject to statutory conditions and effective dates under the DPDP Act, 2023 (core rights
          commencing 13 May 2027) and any applicable international laws (such as GDPR/UK GDPR), you
          may request to:
        </p>
        <ul>
          <li><strong>Access / Summary:</strong> Obtain confirmation and a summary of personal data processed about you and third parties with whom it has been shared.</li>
          <li><strong>Correction &amp; Updating:</strong> Request correction, completion, or updating of inaccurate or outdated personal data.</li>
          <li><strong>Erasure / Deletion:</strong> Request deletion of personal data that is no longer necessary for its stated purpose or after consent is withdrawn, subject to legal retention requirements.</li>
          <li><strong>Consent Withdrawal:</strong> Withdraw consent previously given for optional processing.</li>
          <li><strong>Grievance Redressal:</strong> Submit a complaint regarding any act or omission in our handling of your personal data.</li>
          <li><strong>Nomination (DPDP Section 14, commencing 13 May 2027):</strong> Nominate another individual to exercise your rights in the event of death or incapacity.</li>
        </ul>
        <p>
          To exercise any of these rights, please use our{" "}
          <Link href="/data-protection-and-grievance-redressal#privacy-request">
            Privacy Request Form
          </Link>
          .
        </p>
      </section>

      <section id="children">
        <h2>14. Children&apos;s Personal Data</h2>
        <p>
          This website and our architectural services are directed at adults and business entities
          able to enter into contracts. We do not knowingly collect personal data from individuals
          under <strong>18 years of age</strong>. If you believe a minor has submitted personal
          data through our website, please notify us via{" "}
          <a href={`mailto:${LEGAL_META.email}`}>{LEGAL_META.email}</a> or our grievance form so we
          can review and promptly delete the record.
        </p>
      </section>

      <section id="third-party-links">
        <h2>15. Third-Party Website Links</h2>
        <p>
          Links to external sites (including YouTube, Threads, WhatsApp, and the CRM Client Portal)
          are provided for convenience. Once you leave <span className="font-mono text-sm">designstudio16.co.in</span>,
          your data is governed by the privacy policies of those third-party operators.
        </p>
      </section>

      <section id="grievance">
        <h2>16. Grievance Redressal</h2>
        <p>
          If you have any question, complaint, or privacy concern, please refer to our dedicated{" "}
          <Link href="/data-protection-and-grievance-redressal">
            Data Protection &amp; Grievance Redressal
          </Link>{" "}
          page for contact details, submission procedures, acknowledgement timelines, and
          regulatory escalation channels.
        </p>
      </section>

      <section id="updates">
        <h2>17. Updates to This Privacy Policy</h2>
        <p>
          We may revise this Privacy Policy as laws evolve—particularly ahead of the{" "}
          <strong>13 May 2027</strong> DPDP substantive commencement milestone—or when new website
          features or third-party integrations are introduced. Updates will be reflected by the
          &ldquo;Last Updated&rdquo; date and version number at the top of this page.
        </p>
      </section>
    </LegalPageLayout>
  );
}
