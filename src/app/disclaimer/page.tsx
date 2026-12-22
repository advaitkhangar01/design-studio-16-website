import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { LEGAL_META, type TocItem } from "@/data/legal";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Website disclaimer for Design Studio 16 covering general information, architectural and design content, indicative estimates, timelines, regulatory approvals, and third-party resources.",
  alternates: { canonical: "/disclaimer" },
  openGraph: {
    title: "Disclaimer | DESIGN STUDIO 16",
    description:
      "Limitations on reliance regarding architectural information, estimates, approvals, and external links on designstudio16.co.in.",
    url: `${LEGAL_META.websiteUrl}/disclaimer`,
  },
};

const TOC: TocItem[] = [
  { id: "general", label: "General Website Disclaimer" },
  { id: "professional", label: "Professional Service Disclaimer" },
  { id: "architectural", label: "Architectural & Design Content" },
  { id: "estimates", label: "Estimates & Indicative Costs" },
  { id: "timelines", label: "Project Timelines & Projections" },
  { id: "approvals", label: "No Guarantee of Regulatory Approvals" },
  { id: "third-party", label: "Third-Party Links & Resources" },
  { id: "accuracy", label: "Accuracy & Completeness" },
  { id: "reliance", label: "Limitation of Reliance" },
  { id: "contact", label: "Clarifications & Contact" },
];

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      currentSlug="disclaimer"
      code="L-04"
      title="Disclaimer"
      subtitle="Important limitations governing reliance on portfolio images, editorial articles, design descriptions, estimates, and regulatory references published on this website."
      readTime="5 min read"
      toc={TOC}
    >
      <div className="ds16-legal-callout">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#DF6A34]">
          Core Notice
        </p>
        <p className="mt-2">
          All project-specific professional advice, architectural drawings, engineering
          documentation, BOQs, cost estimates, and construction deliverables are governed{" "}
          <strong>exclusively by separately executed written Client Service Agreements</strong>.
          Nothing published on this website substitutes for site-specific professional
          consultation.
        </p>
      </div>

      <section id="general">
        <h2>1. General Website Information Disclaimer</h2>
        <p>
          The information provided on{" "}
          <span className="font-mono text-sm">{LEGAL_META.websiteUrl}</span> by{" "}
          <strong>{LEGAL_META.brandName}</strong> is published solely for general informational,
          educational, and portfolio showcase purposes. Viewing this website or contacting us
          through online forms does not create a binding professional, fiduciary, or contractual
          relationship.
        </p>
      </section>

      <section id="professional">
        <h2>2. Professional Service Disclaimer</h2>
        <p>
          Blog posts, service summaries, FAQ-style explanations, and project case studies do not
          constitute formal architectural, structural, MEP, legal, Vastu, valuation, or municipal
          compliance advice. Decisions regarding land acquisition, construction, demolition,
          structural modification, or statutory submissions must be made only after appointing
          appropriately qualified professionals to assess your specific site and regulations.
        </p>
      </section>

      <section id="architectural">
        <h2>3. Architectural, Render &amp; Design-Related Information</h2>
        <ul>
          <li>
            <strong>3D Visualizations &amp; Renders:</strong> Digital renders, walkthroughs,
            night views, and conceptual graphics are artistic representations intended to convey
            design intent. Actual built finishes, lighting, textures, landscaping, and colour
            tones may vary based on materials, execution quality, daylight, and site conditions.
          </li>
          <li>
            <strong>Portfolio &amp; Ongoing Projects:</strong> Built and ongoing project images
            reflect specific briefs, budgets, and historical regulatory norms applicable to those
            sites and may not be replicable on other plots.
          </li>
          <li>
            <strong>No Construction Warranty from Images:</strong> Website imagery does not imply
            suitability of any depicted layout, structural system, or material for your specific
            property.
          </li>
        </ul>
      </section>

      <section id="estimates">
        <h2>4. Estimates, Calculations &amp; Indicative Costs</h2>
        <p>
          Any construction costs, square-footage figures, budget references, or area calculations
          mentioned on this website or in initial discussions are purely indicative and subject to
          significant variation due to market rates, material specifications, soil conditions,
          structural complexity, contractor pricing, statutory levies, and GST. Formal cost
          planning requires detailed drawings and project-specific bills of quantities (BOQs).
        </p>
      </section>

      <section id="timelines">
        <h2>5. Project Timelines &amp; Projections</h2>
        <p>
          Estimated durations for design, sanctioning, or construction referenced anywhere on this
          website are approximate illustrations only. Real-world schedules depend on client
          decision turnaround, contractor mobilization, supply chains, weather, labour
          availability, and government authority review timelines.
        </p>
      </section>

      <section id="approvals">
        <h2>6. No Guarantee of Regulatory Approvals</h2>
        <p>
          While {LEGAL_META.brandName} offers documentation and liaison support for municipal
          sanctions and building permits, final grant, rejection, modification, or delay of any
          planning approval, FSI/FAR calculation, environmental clearance, fire NOC, or occupancy
          certificate rests entirely with the competent statutory authority (such as NMC, NIT,
          local urban/rural authorities, or state agencies). No guarantee of approval or timeline
          can be given.
        </p>
      </section>

      <section id="third-party">
        <h2>7. Third-Party Links &amp; External Resources</h2>
        <p>
          This website may contain links or embeds from third-party platforms (including Google
          Maps, WhatsApp, YouTube, Threads, and the external CRM Client Portal).{" "}
          {LEGAL_META.brandName} does not verify, control, or endorse the accuracy, availability,
          or security of external content.
        </p>
      </section>

      <section id="accuracy">
        <h2>8. Accuracy &amp; Completeness of Information</h2>
        <p>
          Although reasonable efforts are made to keep portfolio data, building bye-law
          references, and editorial content accurate and up to date, laws (including Maharashtra
          UDCPR amendments and municipal circulars), technical standards, and project statuses
          evolve. We do not warrant that every page is free of typographical errors, omissions, or
          outdated references.
        </p>
      </section>

      <section id="reliance">
        <h2>9. Limitation of Reliance on Website Content</h2>
        <p>
          Any reliance you place on general website content is strictly at your own discretion and
          risk. Nothing in this Disclaimer limits non-waivable statutory rights available under
          Indian law where applicable. Please review our{" "}
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link> for full legal terms.
        </p>
      </section>

      <section id="contact">
        <h2>10. Clarifications &amp; Contact</h2>
        <p>
          To obtain verified, project-specific advice or confirm any detail published on this
          website, please contact {LEGAL_META.principalArchitect} at{" "}
          <a href={`mailto:${LEGAL_META.email}`}>{LEGAL_META.email}</a> or{" "}
          <a href={LEGAL_META.phoneHref}>{LEGAL_META.phoneDisplay}</a>.
        </p>
      </section>
    </LegalPageLayout>
  );
}
