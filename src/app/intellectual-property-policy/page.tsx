import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { LEGAL_META, type TocItem } from "@/data/legal";

export const metadata: Metadata = {
  title: "Intellectual Property Policy",
  description:
    "Intellectual Property Policy of Design Studio 16 covering website content, brand identity, architectural drawings, renders, photographs, client materials, and IP transfer conditions under Indian law.",
  alternates: { canonical: "/intellectual-property-policy" },
  openGraph: {
    title: "Intellectual Property Policy | DESIGN STUDIO 16",
    description:
      "Protection and licensing terms for architectural drawings, renders, photographs, and brand identity at Design Studio 16.",
    url: `${LEGAL_META.websiteUrl}/intellectual-property-policy`,
  },
};

const TOC: TocItem[] = [
  { id: "website-content", label: "Ownership of Website Content" },
  { id: "brand-trademarks", label: "Logo, Brand Identity & Trademarks" },
  { id: "drawings", label: "Architectural Drawings & Design Materials" },
  { id: "visual-assets", label: "Photographs, Renders & Visual Assets" },
  { id: "methodologies", label: "Documents & Proprietary Methodologies" },
  { id: "restrictions", label: "Restrictions on Copying & Commercial Reuse" },
  { id: "client-materials", label: "Client-Owned Materials" },
  { id: "ip-transfer", label: "Intellectual Property Transfer Conditions" },
  { id: "third-party-assets", label: "Third-Party Licensed Assets" },
  { id: "infringement", label: "Reporting Suspected Infringement" },
];

export default function IntellectualPropertyPolicyPage() {
  return (
    <LegalPageLayout
      currentSlug="intellectual-property-policy"
      code="L-06"
      title="Intellectual Property Policy"
      subtitle="Terms governing ownership, copyright protection, permitted use, client-owned inputs, and licensing of architectural drawings, renders, photographs, and brand assets."
      readTime="6 min read"
      toc={TOC}
    >
      <div className="ds16-legal-callout">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#DF6A34]">
          Statutory Basis
        </p>
        <p className="mt-2">
          Original architectural works, artistic drawings, photographs, 3D renders, and written
          content published by <strong>{LEGAL_META.brandName}</strong> are protected under the{" "}
          <strong>Copyright Act, 1957</strong> and applicable Indian intellectual property laws.
          Specific project licensing terms are confirmed in each executed Client Service Agreement.
        </p>
      </div>

      <section id="website-content">
        <h2>1. Ownership of Website Content</h2>
        <p>
          All content appearing on{" "}
          <span className="font-mono text-sm">{LEGAL_META.websiteUrl}</span>—including page
          layouts, typography styling, editorial articles, blog content, project descriptions,
          graphics, and underlying source code—is the proprietary property of{" "}
          <strong>{LEGAL_META.brandName}</strong> or is used under valid licence. Accessing the
          website grants you only a limited, non-exclusive, revocable right to view pages for
          personal or non-commercial reference.
        </p>
      </section>

      <section id="brand-trademarks">
        <h2>2. Logo, Brand Identity &amp; Trademarks</h2>
        <p>
          The name <strong>&ldquo;DESIGN STUDIO 16&rdquo;</strong>, its wordmarks, monograms,
          colour system, logos (<span className="font-mono text-sm">logo-white.jpg</span>,{" "}
          <span className="font-mono text-sm">logo-black.jpg</span>), and associated brand
          elements identify the practice of {LEGAL_META.principalArchitect}.
        </p>
        <p>
          <strong>Registration Status Notice:</strong> Formal trademark registration numbers or
          pending application details under the <strong>Trade Marks Act, 1999</strong> are not
          claimed on this page until verified (
          {LEGAL_META.placeholders.businessRegistration}). Regardless of statutory registration
          status, unauthorized use that causes confusion or passes off third-party services as
          ours is strictly prohibited under applicable Indian law.
        </p>
      </section>

      <section id="drawings">
        <h2>3. Architectural Drawings &amp; Design Materials</h2>
        <p>
          Under the <strong>Copyright Act, 1957</strong> (including provisions protecting artistic
          works and works of architecture), copyright in all concept sketches, floor plans,
          elevations, sections, structural coordination layouts, working drawings, BOQs, and CAD/BIM
          models created by {LEGAL_META.brandName} remains vested in the studio (or its principal
          author) unless expressly assigned in writing.
        </p>
        <p>
          Upon full payment of agreed stage fees for a commissioned project, the client is
          ordinarily granted a <strong>non-exclusive, site-specific licence</strong> to use the
          final issued drawings solely for constructing and maintaining that single identified
          project on the designated plot. Drawings may not be reused on another site, sold, or
          materially altered without written permission.
        </p>
      </section>

      <section id="visual-assets">
        <h2>4. Photographs, Renders &amp; Visual Assets</h2>
        <p>
          Project photography, night views, 3D architectural renders, walkthrough frames, and
          ongoing-site imagery displayed across our portfolio and blog remain protected works.
          Unauthorised removal of attribution, republication in promotional brochures, real-estate
          listings, competing architect portfolios, or social media reposting without credit and
          written permission is prohibited.
        </p>
        <p>
          Unless restricted by a written confidentiality agreement with the client,{" "}
          {LEGAL_META.brandName} reserves the customary right to photograph completed projects and
          display non-confidential renders or photographs in its portfolio, website, press
          submissions, and award entries.
        </p>
      </section>

      <section id="methodologies">
        <h2>5. Documents &amp; Proprietary Methodologies</h2>
        <p>
          Studio templates, drafting standards, checklists, specification sheets, detail libraries,
          and internal design workflows remain the exclusive intellectual property and confidential
          know-how of {LEGAL_META.brandName}.
        </p>
      </section>

      <section id="restrictions">
        <h2>6. Restrictions on Copying, Distribution &amp; Commercial Reuse</h2>
        <p>Without prior written consent from {LEGAL_META.brandName}, you may not:</p>
        <ul>
          <li>Reproduce, copy, download in bulk, scrape, mirror, or redistribute any portfolio images, drawings, or articles;</li>
          <li>Use our images, plans, or text for commercial marketing, real-estate promotion, competitive bidding, or AI model training datasets;</li>
          <li>Modify, crop out branding, create derivative works, or misattribute authorship of our designs; or</li>
          <li>Reuse preliminary concept designs prepared for an aborted or unpaid proposal.</li>
        </ul>
      </section>

      <section id="client-materials">
        <h2>7. Client-Owned Materials</h2>
        <p>
          Documents, title deeds, land surveys, photographs, existing drawings, brand logos, or
          briefs supplied by a client remain the property of the respective client (or their
          original licensors). By submitting materials to us, the client confirms they hold the
          necessary rights and grants {LEGAL_META.brandName} a limited licence to use those
          materials solely to evaluate enquiries or execute the commissioned project.
        </p>
      </section>

      <section id="ip-transfer">
        <h2>8. Intellectual Property Transfer Conditions</h2>
        <p>
          No assignment or transfer of copyright (including editable native CAD/BIM/3D source
          files) occurs automatically upon payment of design fees. Any assignment or transfer of
          intellectual property rights under <strong>Section 19 of the Copyright Act, 1957</strong>{" "}
          must be:
        </p>
        <ol>
          <li>Expressly agreed in a signed written agreement;</li>
          <li>Clear as to the specific works, rights, duration, and territory assigned; and</li>
          <li>Subject to complete settlement of all agreed fees and applicable assignment charges.</li>
        </ol>
      </section>

      <section id="third-party-assets">
        <h2>9. Third-Party Licensed Assets</h2>
        <p>
          Certain technical components used on this website—such as open-source software libraries
          (Next.js, React, Tailwind CSS, Lucide icons, Motion) and webfonts (Barlow Condensed,
          Manrope, IBM Plex Mono via Google Fonts)—remain the property of their respective owners
          and are used under their applicable open-source or commercial licences.
        </p>
      </section>

      <section id="infringement">
        <h2>10. Reporting Suspected Infringement &amp; Permissions</h2>
        <p>
          If you wish to request licensing or press permission for any asset, or if you believe
          any material on this website inadvertently infringes your copyright or trademark, please
          email <a href={`mailto:${LEGAL_META.email}`}>{LEGAL_META.email}</a> with:
        </p>
        <ul>
          <li>Your full name, contact information, and proof of ownership or authority;</li>
          <li>The exact URL or asset description in question; and</li>
          <li>A brief statement explaining the permission requested or concern raised.</li>
        </ul>
        <p>
          See also our <Link href="/terms-and-conditions">Terms &amp; Conditions</Link> and{" "}
          <Link href="/disclaimer">Disclaimer</Link>.
        </p>
      </section>
    </LegalPageLayout>
  );
}
