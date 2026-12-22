import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { LEGAL_META, type TocItem } from "@/data/legal";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Refund and Cancellation Policy for Design Studio 16 detailing advance payments, work completed, client- and studio-initiated cancellations, timelines, non-refundable disbursements, and statutory consumer rights.",
  alternates: { canonical: "/refund-and-cancellation-policy" },
  openGraph: {
    title: "Refund & Cancellation Policy | DESIGN STUDIO 16",
    description:
      "Fair, transparent cancellation and refund principles for architectural and interior design engagements with Design Studio 16.",
    url: `${LEGAL_META.websiteUrl}/refund-and-cancellation-policy`,
  },
};

const TOC: TocItem[] = [
  { id: "scope", label: "Scope & Agreement Precedence" },
  { id: "cancellation-conditions", label: "Conditions for Cancellation" },
  { id: "advance", label: "Advance Payment Treatment" },
  { id: "work-completed", label: "Work Already Completed" },
  { id: "client-cancellation", label: "Client-Initiated Cancellations" },
  { id: "studio-cancellation", label: "Company-Initiated Cancellations" },
  { id: "refund-eligibility", label: "Refund Eligibility" },
  { id: "non-refundable", label: "Non-Refundable Expenses & Disbursements" },
  { id: "processing", label: "Refund Processing Timelines" },
  { id: "disputes", label: "Payment Disputes & Consumer Rights" },
];

export default function RefundAndCancellationPolicyPage() {
  return (
    <LegalPageLayout
      currentSlug="refund-and-cancellation-policy"
      code="L-05"
      title="Refund & Cancellation Policy"
      subtitle="Clear, fair principles governing cancellations, stage-based architectural fees, advance payments, completed work, and statutory consumer protections."
      readTime="6 min read"
      toc={TOC}
    >
      <div className="ds16-legal-callout">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#DF6A34]">
          Online Payment Notice
        </p>
        <p className="mt-2">
          Design Studio 16 does <strong>not</strong> accept online payments or e-commerce orders
          through this website. All architectural, interior, urban design, and sanction
          engagements are billed offline pursuant to a separately executed{" "}
          <strong>Client Service Agreement / Letter of Appointment</strong>. Where an executed
          agreement specifies bespoke milestone or termination clauses, those clauses govern that
          specific commission, subject to mandatory Indian law.
        </p>
      </div>

      <section id="scope">
        <h2>1. Scope &amp; Agreement Precedence</h2>
        <p>
          This policy outlines the general cancellation and refund framework applied by{" "}
          <strong>{LEGAL_META.brandName}</strong> when a client cancels or pauses a commissioned
          professional service engagement. It is designed to fairly compensate completed
          professional work while respecting client and statutory consumer rights under the{" "}
          <strong>Indian Contract Act, 1872</strong> and, where applicable, the{" "}
          <strong>Consumer Protection Act, 2019</strong>.
        </p>
      </section>

      <section id="cancellation-conditions">
        <h2>2. Conditions for Cancellation of Services</h2>
        <p>
          Either party may request cancellation or suspension of an active commission by issuing a{" "}
          <strong>written notice</strong> (email to{" "}
          <a href={`mailto:${LEGAL_META.email}`}>{LEGAL_META.email}</a> or signed letter delivered
          to {LEGAL_META.addressFull}) clearly stating the project name, effective date of
          cancellation, and reason. Verbal requests must be confirmed in writing before billing
          reconciliation begins.
        </p>
      </section>

      <section id="advance">
        <h2>3. Advance Payment Treatment</h2>
        <p>
          An initial advance or mobilization retainer secures studio capacity, scheduling, initial
          site study, and project onboarding. An advance is <strong>not</strong> automatically
          forfeited without reference to actual work performed:
        </p>
        <ul>
          <li>
            If a client cancels <strong>before</strong> any site visit, research, conceptual work,
            or third-party disbursement begins, any unearned balance of the advance (net of
            documented administrative/mobilization costs, if agreed in writing) is eligible for
            refund.
          </li>
          <li>
            Once professional work commences, the advance is adjusted against the proportionate
            value of work completed up to the date of written cancellation notice.
          </li>
        </ul>
      </section>

      <section id="work-completed">
        <h2>4. Work Already Completed</h2>
        <p>
          Architectural and design services are bespoke intellectual work delivered in stages.
          Upon cancellation, {LEGAL_META.brandName} will prepare a written reconciliation statement
          detailing:
        </p>
        <ol>
          <li>All completed and formally submitted stages (100% of the agreed stage fee);</li>
          <li>Any partially completed current stage (calculated on a fair, proportionate basis reflecting documented drawings, models, site visits, or consultant coordination completed); and</li>
          <li>Reimbursable third-party disbursements actually incurred on the client&apos;s behalf.</li>
        </ol>
        <p>
          Subject to full settlement of undisputed amounts due for completed work, the studio will
          release the deliverables corresponding to the paid stages (under the limited licence
          terms of the <Link href="/intellectual-property-policy">Intellectual Property Policy</Link>
          ).
        </p>
      </section>

      <section id="client-cancellation">
        <h2>5. Client-Initiated Cancellations</h2>
        <p>
          If a client chooses to cancel or indefinitely pause a project for reasons unrelated to a
          material breach by {LEGAL_META.brandName}:
        </p>
        <ul>
          <li>The client remains liable for fees covering all work completed and committed up to the effective date of the written cancellation notice.</li>
          <li>Any advance payment exceeding the total value of completed work and verified reimbursable expenses will be refunded.</li>
          <li>If a project is placed on hold at the client&apos;s request for more than 60–90 days (as specified in the agreement), restart may require a revised schedule and updated quotation if statutory norms or market rates have changed.</li>
        </ul>
      </section>

      <section id="studio-cancellation">
        <h2>6. Company-Initiated Cancellations</h2>
        <p>
          If {LEGAL_META.brandName} cancels a commission for reasons within the studio&apos;s
          control (excluding force majeure or client breach/non-payment), the client will receive:
        </p>
        <ul>
          <li>Written notice explaining the reason and effective date;</li>
          <li>A complete handover of all deliverables already paid for; and</li>
          <li>A refund of any unearned portion of advance payments for unperformed stages.</li>
        </ul>
        <p>
          Where cancellation arises from non-payment of undisputed invoices, failure to provide
          critical site/legal documents, or unlawful site instructions, completed work remains
          payable.
        </p>
      </section>

      <section id="refund-eligibility">
        <h2>7. Refund Eligibility</h2>
        <p>A refund may be approved where:</p>
        <ul>
          <li>An advance or overpayment exceeds the value of completed work and verified disbursements;</li>
          <li>Duplicate payment occurs due to a banking or invoicing error; or</li>
          <li>Mutual written agreement confirms a partial or full refund upon cancellation.</li>
        </ul>
        <p>
          Nothing in this policy restricts any refund or remedy that may be lawfully ordered by a
          competent court, arbitrator, or Consumer Disputes Redressal Commission where applicable.
        </p>
      </section>

      <section id="non-refundable">
        <h2>8. Non-Refundable Expenses &amp; Disbursements</h2>
        <p>
          Where legally permissible and supported by receipts or written approval, the following
          are non-refundable once incurred:
        </p>
        <ul>
          <li>Government, municipal, or statutory scrutiny/submission/challan fees paid to authorities;</li>
          <li>Fees already paid to independent third-party consultants (e.g., soil testing, land surveying, structural/MEP specialists) for work delivered;</li>
          <li>Actual printing, plotting, physical model-making, and approved outstation travel expenses; and</li>
          <li>Taxes already remitted to the government (such as GST), where statutory credit-note reversal is not legally permissible.</li>
        </ul>
      </section>

      <section id="processing">
        <h2>9. Refund Processing Timelines</h2>
        <p>
          Once a cancellation reconciliation statement is mutually confirmed in writing (and the
          client provides verified bank account details matching the original payer), approved
          refunds are typically processed via NEFT/RTGS/UPI within{" "}
          <strong>15 to 21 working days</strong>. Bank clearing delays outside our control may add
          standard inter-bank processing time.
        </p>
      </section>

      <section id="disputes">
        <h2>10. Disputes Concerning Payments &amp; Statutory Consumer Rights</h2>
        <p>
          If you disagree with any invoice, stage calculation, or refund reconciliation, please
          raise a written query within 15 days at{" "}
          <a href={`mailto:${LEGAL_META.email}`}>{LEGAL_META.email}</a> so both parties can review
          the underlying records in good faith.
        </p>
        <p>
          <strong>No Unlawful Waiver:</strong> This policy does <strong>not</strong> exclude,
          restrict, or waive any non-waivable statutory right available to eligible consumers under
          the <strong>Consumer Protection Act, 2019</strong> or other applicable Indian laws.
          Disputes that cannot be resolved amicably remain subject to the dispute resolution terms
          in our <Link href="/terms-and-conditions#disputes">Terms &amp; Conditions</Link>.
        </p>
      </section>
    </LegalPageLayout>
  );
}
