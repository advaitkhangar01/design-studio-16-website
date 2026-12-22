import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { LEGAL_META, type TocItem } from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing use of the Design Studio 16 website, enquiries, architectural service engagements, intellectual property, liability, and dispute resolution under Indian law.",
  alternates: { canonical: "/terms-and-conditions" },
  openGraph: {
    title: "Terms & Conditions | DESIGN STUDIO 16",
    description:
      "Terms governing website usage, client enquiries, architectural engagements, and Indian governing law for Design Studio 16.",
    url: `${LEGAL_META.websiteUrl}/terms-and-conditions`,
  },
};

const TOC: TocItem[] = [
  { id: "introduction", label: "Introduction & Acceptance" },
  { id: "eligibility", label: "Website Usage & Eligibility" },
  { id: "services", label: "Description of Services" },
  { id: "engagement", label: "Client Engagement & Service Agreements" },
  { id: "quotations", label: "Quotations, Proposals & Payment Terms" },
  { id: "timelines", label: "Project Timelines & Delivery" },
  { id: "revisions", label: "Revisions, Modifications & Scope Changes" },
  { id: "client-obligations", label: "Client Responsibilities" },
  { id: "ip", label: "Intellectual Property Ownership" },
  { id: "copyright", label: "Copyright & Trademark Notice" },
  { id: "third-party", label: "Website Content & Third-Party Materials" },
  { id: "confidentiality", label: "Confidentiality Obligations" },
  { id: "restrictions", label: "Restrictions & Prohibited Activities" },
  { id: "liability", label: "Limitation of Liability" },
  { id: "indemnification", label: "Indemnification" },
  { id: "force-majeure", label: "Service Interruptions & Force Majeure" },
  { id: "termination", label: "Suspension & Termination" },
  { id: "disputes", label: "Dispute Resolution & Arbitration" },
  { id: "governing-law", label: "Governing Law & Jurisdiction" },
  { id: "amendments", label: "Amendments to These Terms" },
  { id: "contact", label: "Contact & Grievance Information" },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPageLayout
      currentSlug="terms-and-conditions"
      code="L-01"
      title="Terms & Conditions"
      subtitle="These Terms govern your access to and use of designstudio16.co.in and outline the boundary between general website browsing and separately executed architectural service agreements."
      readTime="9 min read"
      toc={TOC}
    >
      <div className="ds16-legal-callout">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#DF6A34]">
          Important Distinction
        </p>
        <p className="mt-2">
          These Terms &amp; Conditions govern <strong>website access and preliminary enquiries</strong>.
          They do not constitute a binding architectural appointment, fee contract, or professional
          engineering engagement. All commissioned services are governed exclusively by a{" "}
          <strong>separately executed written Client Service Agreement / Letter of Appointment</strong>{" "}
          under the Indian Contract Act, 1872.
        </p>
      </div>

      <section id="introduction">
        <h2>1. Introduction &amp; Acceptance of Terms</h2>
        <p>
          Welcome to <strong>{LEGAL_META.brandName}</strong> ({" "}
          <span className="font-mono text-sm">{LEGAL_META.websiteUrl}</span>), an architecture,
          urban design, and interior design practice led by{" "}
          <strong>{LEGAL_META.principalArchitect}</strong> ({LEGAL_META.qualification}), operating
          from {LEGAL_META.addressFull}.
        </p>
        <p>
          <strong>Entity Verification Details:</strong> {LEGAL_META.placeholders.legalEntityName} ·{" "}
          {LEGAL_META.placeholders.coaNumber} · {LEGAL_META.placeholders.gstin} ·{" "}
          {LEGAL_META.placeholders.businessRegistration}.
        </p>
        <p>
          By accessing, browsing, or submitting an enquiry through this website, you acknowledge
          that you have read, understood, and agree to be bound by these Terms &amp; Conditions,
          our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>,{" "}
          <Link href="/cookie-policy">Cookie Policy</Link>,{" "}
          <Link href="/disclaimer">Disclaimer</Link>, and{" "}
          <Link href="/intellectual-property-policy">Intellectual Property Policy</Link>. If you do
          not agree with any part of these Terms, please discontinue use of the website.
        </p>
      </section>

      <section id="eligibility">
        <h2>2. Website Usage &amp; Eligibility</h2>
        <p>
          Use of this website is permitted only to persons legally competent to enter into a
          binding contract under <strong>Section 11 of the Indian Contract Act, 1872</strong>{" "}
          (generally 18 years of age or older, of sound mind, and not disqualified by law). If you
          access this website on behalf of a company, partnership, housing society, institution, or
          other legal entity, you represent that you have authority to bind that entity to these
          Terms.
        </p>
        <p>
          We do not offer online account registration, e-commerce checkout, or paid digital
          downloads on this public website. Existing engaged clients accessing{" "}
          <span className="font-mono text-sm">{LEGAL_META.crmPortalUrl}</span> are subject to the
          separate credentials, confidentiality terms, and access controls issued for that portal.
        </p>
      </section>

      <section id="services">
        <h2>3. Description of Services</h2>
        <p>
          This website displays portfolio documentation, ongoing project updates, editorial
          articles, and general information about professional services offered by{" "}
          {LEGAL_META.brandName}, including:
        </p>
        <ul>
          <li>Architectural Planning (residential, commercial, institutional, hospitality)</li>
          <li>Interior Design and bespoke spatial fit-outs</li>
          <li>Urban Design and public-realm master planning</li>
          <li>Layout Design and circulation planning</li>
          <li>Sanction &amp; Approvals documentation and municipal liaison</li>
          <li>3D Visualization, architectural renders, and walkthrough studies</li>
        </ul>
        <p>
          Website descriptions are illustrative. Actual scope, deliverables, statutory
          responsibilities, and exclusions for any project are confirmed solely in a written
          proposal and executed service agreement.
        </p>
      </section>

      <section id="engagement">
        <h2>4. Client Engagement &amp; Service Agreements</h2>
        <p>
          Submitting an enquiry via the contact form, email, phone, or WhatsApp does{" "}
          <strong>not</strong> create a client-architect relationship or obligate{" "}
          {LEGAL_META.brandName} to accept a commission. A formal engagement commences only when:
        </p>
        <ol>
          <li>Both parties execute a written Service Agreement / Letter of Appointment specifying scope, fee structure, deliverables, and timelines; and</li>
          <li>Any agreed initial retainer or advance payment is received and acknowledged in writing.</li>
        </ol>
        <p>
          In the event of any conflict between these website Terms and an executed Client Service
          Agreement, the executed Client Service Agreement shall prevail for that project.
        </p>
      </section>

      <section id="quotations">
        <h2>5. Quotations, Proposals &amp; Payment Terms</h2>
        <p>
          All fee quotations, proposals, and estimates issued by {LEGAL_META.brandName} are
          non-binding until accepted in writing and remain valid only for the period stated on the
          document (or, if unstated, 30 calendar days from issue).
        </p>
        <ul>
          <li>
            <strong>Stage-Based Billing:</strong> Architectural and interior design fees are
            typically linked to defined project stages (e.g., site study, concept, working
            drawings, sanction submission, site supervision) as detailed in the applicable
            agreement.
          </li>
          <li>
            <strong>Taxes &amp; Invoicing:</strong> Applicable Goods and Services Tax (GST) or
            other statutory taxes under the CGST Act, 2017 / Maharashtra SGST Act shall be charged
            in addition to professional fees wherever legally applicable. Verification status:{" "}
            {LEGAL_META.placeholders.gstin}.
          </li>
          <li>
            <strong>Third-Party &amp; Statutory Fees:</strong> Municipal scrutiny fees, development
            charges, structural/MEP sub-consultant fees, soil testing, surveying, printing, and
            travel expenses are excluded unless expressly stated in writing.
          </li>
          <li>
            <strong>No Online Payments:</strong> This website does not process online card or UPI
            payments. Payments should be made only to officially verified studio bank accounts
            specified in issued invoices.
          </li>
        </ul>
      </section>

      <section id="timelines">
        <h2>6. Project Timelines &amp; Delivery Obligations</h2>
        <p>
          Any timelines shared on this website or in preliminary discussions are indicative only.
          Actual delivery schedules depend on timely receipt of client inputs (site surveys, title
          documents, briefs, approvals), third-party consultant deliverables, and statutory or
          municipal review cycles over which {LEGAL_META.brandName} has no control.
        </p>
      </section>

      <section id="revisions">
        <h2>7. Revisions, Modifications &amp; Scope Changes</h2>
        <p>
          Each stage under a Client Service Agreement includes only the number and type of design
          revisions expressly specified in that agreement. Material changes to the approved brief,
          plot area, structural grid, programme, or additional deliverables requested after stage
          sign-off constitute a scope change and may require revised timelines and additional
          professional fees approved in writing.
        </p>
      </section>

      <section id="client-obligations">
        <h2>8. Client Responsibilities &amp; Obligations</h2>
        <p>When engaging {LEGAL_META.brandName}, clients are responsible for:</p>
        <ul>
          <li>Providing accurate, complete, and legally valid site documents, ownership proofs, surveys, and statutory disclosures.</li>
          <li>Ensuring clear site access for measurements, inspections, and documentation.</li>
          <li>Appointing qualified contractors, site engineers, and statutory specialists unless expressly included in our scope.</li>
          <li>Reviewing and approving stage drawings in writing before execution begins on site.</li>
          <li>Ensuring compliance with applicable building laws, safety norms, and neighbourhood covenants during construction.</li>
        </ul>
      </section>

      <section id="ip">
        <h2>9. Intellectual Property Ownership</h2>
        <p>
          All content published on this website—including text, architectural drawings, layouts,
          3D renders, photographs, graphics, brand marks, and website code—is owned by or licensed
          to {LEGAL_META.brandName}. Terms governing ownership, limited licence to use issued
          drawings for a single designated site, and conditions for IP transfer are detailed in our{" "}
          <Link href="/intellectual-property-policy">Intellectual Property Policy</Link>.
        </p>
      </section>

      <section id="copyright">
        <h2>10. Copyright &amp; Trademark Protection</h2>
        <p>
          Original architectural works, artistic drawings, photographs, renders, and written
          content are protected under the <strong>Copyright Act, 1957</strong>. The brand name{" "}
          <strong>{LEGAL_META.brandName}</strong> and associated logos are claimed as proprietary
          brand identifiers; formal trademark registration status under the{" "}
          <strong>Trade Marks Act, 1999</strong> is subject to verification (
          {LEGAL_META.placeholders.businessRegistration}). Nothing on this website grants a licence
          to reproduce, register, or commercially exploit our brand identifiers or creative works.
        </p>
      </section>

      <section id="third-party">
        <h2>11. Website Content &amp; Third-Party Materials</h2>
        <p>
          This website may embed third-party resources (such as the Google Maps iframe on the
          Contact page) or link to external services (such as the CRM Client Portal, WhatsApp,
          YouTube, and Threads). {LEGAL_META.brandName} does not control, endorse, or assume
          responsibility for third-party content, availability, or privacy practices.
        </p>
      </section>

      <section id="confidentiality">
        <h2>12. Confidentiality Obligations</h2>
        <p>
          Information marked as confidential or shared in connection with a preliminary project
          enquiry will be handled with reasonable care and not publicly disclosed except to
          personnel, advisers, or statutory authorities with a legitimate need to know or where
          required by law. Detailed mutual confidentiality obligations for active projects are
          governed by the executed Client Service Agreement (or a separate NDA where requested).
        </p>
      </section>

      <section id="restrictions">
        <h2>13. Restrictions on Unauthorized Use &amp; Prohibited Activities</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Copy, scrape, reproduce, distribute, or commercially reuse portfolio photographs, architectural drawings, or blog articles without prior written permission.</li>
          <li>Use automated tools, bots, or scripts to overload, disrupt, or probe vulnerabilities in the website or its API endpoints (including <span className="font-mono text-sm">/api/enquiry</span> and <span className="font-mono text-sm">/api/privacy-request</span>).</li>
          <li>Submit false, misleading, defamatory, unlawful, or spam content through any website form.</li>
          <li>Impersonate {LEGAL_META.brandName}, {LEGAL_META.principalArchitect}, or any client, or misrepresent any affiliation.</li>
          <li>Attempt unauthorized access to server directories, logs, non-public assets, or the external CRM portal.</li>
        </ul>
      </section>

      <section id="liability">
        <h2>14. Limitation of Liability</h2>
        <p>
          To the extent permitted by applicable Indian law, this website and its general
          informational content are provided on an &ldquo;as is&rdquo; and &ldquo;as
          available&rdquo; basis. {LEGAL_META.brandName} shall not be liable for indirect,
          incidental, or consequential losses arising solely from reliance on general website
          information or temporary website unavailability.
        </p>
        <p>
          <strong>Statutory Carve-Out:</strong> Nothing in these Terms excludes or limits liability
          that cannot legally be excluded or limited under Indian law, including liability for
          fraud, wilful misconduct, gross negligence, or mandatory statutory rights of consumers
          under the <strong>Consumer Protection Act, 2019</strong> where applicable. Liability caps
          for commissioned architectural projects are governed exclusively by the applicable
          executed Client Service Agreement.
        </p>
      </section>

      <section id="indemnification">
        <h2>15. Indemnification</h2>
        <p>
          You agree to indemnify and hold harmless {LEGAL_META.brandName}, its principal
          architect, employees, and consultants from direct, documented claims, liabilities, and
          reasonable legal expenses arising out of your material breach of these Terms, unlawful
          use of the website, or infringement of third-party rights through materials submitted by
          you.
        </p>
      </section>

      <section id="force-majeure">
        <h2>16. Service Interruptions &amp; Force Majeure</h2>
        <p>
          We may temporarily suspend or modify parts of the website for maintenance, security
          updates, or technical upgrades. Neither party shall be held liable for failure or delay
          in performing obligations caused by events beyond reasonable control, including natural
          disasters, extreme weather, fire, epidemics, strikes, power or telecommunications
          outages, government orders, or regulatory lockdowns.
        </p>
      </section>

      <section id="termination">
        <h2>17. Suspension &amp; Termination</h2>
        <p>
          We reserve the right to restrict or block access to this website for any user who
          violates these Terms or poses a security risk. Termination of active architectural or
          interior design commissions is governed by the executed Client Service Agreement and our{" "}
          <Link href="/refund-and-cancellation-policy">Refund &amp; Cancellation Policy</Link>.
        </p>
      </section>

      <section id="disputes">
        <h2>18. Dispute Resolution &amp; Arbitration</h2>
        <p>
          Parties shall first attempt to resolve any dispute arising out of these Terms or website
          use amicably through written notice and good-faith negotiation within 30 days.
        </p>
        <p>
          For commercial disputes arising under separately executed Client Service Agreements that
          incorporate an arbitration clause, unresolved disputes shall be referred to arbitration
          in accordance with the <strong>Arbitration and Conciliation Act, 1996</strong> (as
          amended), seated in <strong>{LEGAL_META.jurisdictionCity}, {LEGAL_META.jurisdictionState}</strong>{" "}
          (subject to confirmation in the executed agreement), conducted in English before a sole
          arbitrator mutually appointed or appointed under the Act. Nothing prevents a consumer
          from approaching a competent Consumer Disputes Redressal Commission where statutory
          jurisdiction applies.
        </p>
      </section>

      <section id="governing-law">
        <h2>19. Governing Law &amp; Jurisdiction</h2>
        <p>
          These Terms &amp; Conditions are governed by and construed in accordance with the laws
          of <strong>India</strong>. Subject to the dispute resolution provisions above and any
          non-waivable statutory jurisdiction, courts located in{" "}
          <strong>
            {LEGAL_META.jurisdictionCity}, {LEGAL_META.jurisdictionState}, India
          </strong>{" "}
          shall have exclusive jurisdiction over disputes arising out of or relating to this
          website.
        </p>
      </section>

      <section id="amendments">
        <h2>20. Amendments to These Terms</h2>
        <p>
          We may update these Terms periodically to reflect changes in our website, business
          practices, or applicable laws. The revised version will be posted on this page with an
          updated &ldquo;Last Updated&rdquo; date and version number. Continued use of the website
          after publication constitutes acceptance of the revised Terms.
        </p>
      </section>

      <section id="contact">
        <h2>21. Contact &amp; Grievance Information</h2>
        <p>
          For questions regarding these Terms, website access, or legal notices, please contact:
        </p>
        <div className="ds16-legal-card">
          <p className="font-semibold text-[#0B0B0D]">{LEGAL_META.brandName}</p>
          <p>Principal Architect: {LEGAL_META.principalArchitect} ({LEGAL_META.qualification})</p>
          <p>Address: {LEGAL_META.addressFull} — {LEGAL_META.placeholders.pinCode}</p>
          <p>
            Email:{" "}
            <a href={`mailto:${LEGAL_META.email}`}>{LEGAL_META.email}</a>
          </p>
          <p>
            Phone:{" "}
            <a href={LEGAL_META.phoneHref}>{LEGAL_META.phoneDisplay}</a>
          </p>
          <p className="mt-2">
            Data Protection &amp; Privacy Grievances:{" "}
            <Link href="/data-protection-and-grievance-redressal">
              Data Protection &amp; Grievance Redressal Page
            </Link>
          </p>
        </div>
      </section>
    </LegalPageLayout>
  );
}
