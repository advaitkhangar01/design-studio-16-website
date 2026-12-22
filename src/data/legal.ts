import { STUDIO_INFO } from "@/data/studio";

export const LEGAL_META = {
  effectiveDate: "22 December 2026",
  lastUpdated: "22 December 2026",
  lastUpdatedIso: "2026-12-22",
  policyVersion: "1.0",
  jurisdictionCity: "Nagpur",
  jurisdictionState: "Maharashtra",
  jurisdictionCountry: "India",
  websiteUrl: "https://designstudio16.co.in",
  brandName: STUDIO_INFO.brandName,
  principalArchitect: STUDIO_INFO.principalNameShort,
  principalArchitectFull: STUDIO_INFO.principalArchitect,
  qualification: STUDIO_INFO.qualification,
  email: STUDIO_INFO.email,
  phoneDisplay: STUDIO_INFO.phoneDisplay,
  phoneHref: STUDIO_INFO.phoneHref,
  addressFull: STUDIO_INFO.addressFull,
  crmPortalUrl: STUDIO_INFO.crmPortalUrl,
  // Placeholders for unverified business/statutory details — DO NOT fabricate values.
  placeholders: {
    legalEntityName: "[LEGAL ENTITY NAME & CONSTITUTION — e.g., Sole Proprietorship / LLP / Private Limited — TO BE VERIFIED]",
    coaNumber: "[COUNCIL OF ARCHITECTURE (CoA) REGISTRATION NUMBER — TO BE VERIFIED]",
    gstin: "[GSTIN — IF REGISTERED, TO BE VERIFIED]",
    businessRegistration: "[CIN / LLPIN / UDYAM / SHOP & ESTABLISHMENT NO. — TO BE VERIFIED]",
    pinCode: "[PIN CODE — TO BE VERIFIED]",
    privacyEmail: "[DEDICATED PRIVACY / GRIEVANCE EMAIL — e.g., privacy@designstudio16.co.in, or confirm ddesignstudio.16@gmail.com]",
    grievanceOfficerName: "[DESIGNATED GRIEVANCE OFFICER NAME — TO BE VERIFIED (defaults to Principal Architect pending formal designation)]",
    hostingProvider: "[WEB HOSTING PROVIDER & SERVER REGION — TO BE VERIFIED]",
    webhookOperator: "[CRM / ENQUIRY WEBHOOK OPERATOR & DATA LOCATION — TO BE VERIFIED]",
  },
} as const;

export interface LegalDocumentNav {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  code: string;
  summary: string;
  readTime: string;
}

export const LEGAL_DOCUMENTS: LegalDocumentNav[] = [
  {
    slug: "terms-and-conditions",
    href: "/terms-and-conditions",
    title: "Terms & Conditions",
    shortTitle: "Terms & Conditions",
    code: "L-01",
    summary:
      "Rules governing website access, enquiries, architectural engagements, liability, arbitration, and Indian law.",
    readTime: "9 min read",
  },
  {
    slug: "privacy-policy",
    href: "/privacy-policy",
    title: "Privacy Policy",
    shortTitle: "Privacy Policy",
    code: "L-02",
    summary:
      "How personal data is collected, used, secured, retained, and shared, and your rights under Indian and applicable international laws.",
    readTime: "10 min read",
  },
  {
    slug: "cookie-policy",
    href: "/cookie-policy",
    title: "Cookie Policy",
    shortTitle: "Cookie Policy",
    code: "L-03",
    summary:
      "Cookies, local storage, third-party embeds, consent preferences, and how to withdraw optional consent.",
    readTime: "5 min read",
  },
  {
    slug: "disclaimer",
    href: "/disclaimer",
    title: "Disclaimer",
    shortTitle: "Disclaimer",
    code: "L-04",
    summary:
      "Limitations regarding website content, indicative estimates, timelines, regulatory approvals, and third-party links.",
    readTime: "5 min read",
  },
  {
    slug: "refund-and-cancellation-policy",
    href: "/refund-and-cancellation-policy",
    title: "Refund & Cancellation Policy",
    shortTitle: "Refund & Cancellation",
    code: "L-05",
    summary:
      "Advance payments, milestone billing, cancellation terms, work completed, refunds, and statutory consumer rights.",
    readTime: "6 min read",
  },
  {
    slug: "intellectual-property-policy",
    href: "/intellectual-property-policy",
    title: "Intellectual Property Policy",
    shortTitle: "Intellectual Property",
    code: "L-06",
    summary:
      "Ownership of drawings, renders, photographs, brand identity, client materials, and IP transfer conditions.",
    readTime: "6 min read",
  },
  {
    slug: "data-protection-and-grievance-redressal",
    href: "/data-protection-and-grievance-redressal",
    title: "Data Protection & Grievance Redressal",
    shortTitle: "Data Protection & Grievance",
    code: "L-07",
    summary:
      "Privacy contact details, rights & grievance request form, timelines, escalation paths, and DPDP readiness notice.",
    readTime: "7 min read",
  },
];

export interface RegulatoryEntry {
  instrument: string;
  jurisdiction: string;
  statusAsOfDec2026: string;
  applicability: "Applicable" | "Partially / Transitioning" | "Conditional" | "Not Currently Triggered";
  notes: string;
}

export const REGULATORY_FRAMEWORK: RegulatoryEntry[] = [
  {
    instrument: "Digital Personal Data Protection Act, 2023 (DPDP Act)",
    jurisdiction: "India",
    statusAsOfDec2026: "Phased commencement (13 Nov 2025, 13 Nov 2026 & 13 May 2027)",
    applicability: "Partially / Transitioning",
    notes:
      "Provisions relating to definitions, the Data Protection Board of India (DPBI), and Consent Managers are in force as of November 2025 and November 2026. Core Data Fiduciary duties, notice rules, rights, breach reporting, children's data, and penalties commence on 13 May 2027.",
  },
  {
    instrument: "Digital Personal Data Protection Rules, 2025 (G.S.R. 846(E))",
    jurisdiction: "India",
    statusAsOfDec2026: "Notified 13 Nov 2025; phased rollout",
    applicability: "Partially / Transitioning",
    notes:
      "Rules 2 and 17–21 took effect 13 Nov 2025; Rule 4 & First Schedule (Consent Managers) took effect 13 Nov 2026; Rules 3, 5–16, 22, and 23 commence 13 May 2027.",
  },
  {
    instrument: "Information Technology Act, 2000 (IT Act) & SPDI Rules, 2011",
    jurisdiction: "India",
    statusAsOfDec2026: "In force (Section 43A scheduled for omission 13 May 2027)",
    applicability: "Applicable",
    notes:
      "Applies to electronic records, reasonable security practices, cyber incidents, and intermediary/website operations. Section 43A and the 2011 SPDI Rules remain in effect during the transition until omitted under Section 44(2) of the DPDP Act on 13 May 2027.",
  },
  {
    instrument: "Indian Contract Act, 1872",
    jurisdiction: "India",
    statusAsOfDec2026: "In force",
    applicability: "Applicable",
    notes:
      "Governs website terms acceptance, client engagement agreements, proposals, consideration, breach, and remedies.",
  },
  {
    instrument: "Copyright Act, 1957 & Trade Marks Act, 1999",
    jurisdiction: "India",
    statusAsOfDec2026: "In force",
    applicability: "Applicable",
    notes:
      "Protects architectural drawings, artistic works, photographs, 3D renders, written content, brand names, and logos. Note: statutory trademark rights require verification of actual registration status.",
  },
  {
    instrument: "Consumer Protection Act, 2019",
    jurisdiction: "India",
    statusAsOfDec2026: "In force",
    applicability: "Conditional",
    notes:
      "Applies where a natural person engages services for personal/non-commercial use (e.g., individual residential homeowners) rather than commercial purpose.",
  },
  {
    instrument: "Consumer Protection (E-Commerce) Rules, 2020",
    jurisdiction: "India",
    statusAsOfDec2026: "In force",
    applicability: "Not Currently Triggered",
    notes:
      "This website is an informational portfolio and enquiry platform with no online checkout or e-commerce marketplace transactions. Applicability must be reassessed if paid online services or digital products are introduced.",
  },
  {
    instrument: "Arbitration and Conciliation Act, 1996 (as amended)",
    jurisdiction: "India",
    statusAsOfDec2026: "In force",
    applicability: "Applicable",
    notes:
      "Governs domestic commercial arbitration clauses where incorporated into executed client service agreements or these Terms.",
  },
  {
    instrument: "Architects Act, 1972 & CoA Professional Conduct Regulations",
    jurisdiction: "India",
    statusAsOfDec2026: "In force",
    applicability: "Applicable",
    notes:
      "Relevant to architectural practice and use of the title 'Architect' in India. Individual Council of Architecture (CoA) registration number requires verification before publication.",
  },
  {
    instrument: "CGST Act, 2017 / SGST Act (Maharashtra) & Income Tax Act",
    jurisdiction: "India",
    statusAsOfDec2026: "In force",
    applicability: "Conditional",
    notes:
      "Tax invoicing, GST charges, and TDS apply based on statutory registration thresholds and transaction types. GSTIN status must be verified prior to invoicing.",
  },
  {
    instrument: "EU General Data Protection Regulation (GDPR)",
    jurisdiction: "EEA",
    statusAsOfDec2026: "In force",
    applicability: "Conditional",
    notes:
      "Applies only if Design Studio 16 intentionally offers services to or monitors the behaviour of individuals located in the European Economic Area (Art. 3(2) GDPR). Design Studio 16 primarily serves India.",
  },
  {
    instrument: "UK GDPR & UK Data Protection Act, 2018",
    jurisdiction: "United Kingdom",
    statusAsOfDec2026: "In force",
    applicability: "Conditional",
    notes:
      "Applies only if Design Studio 16 intentionally targets services to or monitors individuals located in the United Kingdom.",
  },
];

export interface TocItem {
  id: string;
  label: string;
}

export interface ThirdPartyService {
  name: string;
  purpose: string;
  dataProcessed: string;
  location: string;
  status: string;
}

export const THIRD_PARTY_SERVICES: ThirdPartyService[] = [
  {
    name: "Google Maps Embed (iframe on /contact)",
    purpose: "Displays the Khamla, Nagpur office location map.",
    dataProcessed: "IP address, browser headers, and cookies/local tokens set directly by Google upon load.",
    location: "Global / United States (Google LLC)",
    status: "Active on /contact",
  },
  {
    name: "External CRM Client Portal (crm.designstudio16.co.in)",
    purpose: "Project coordination and document portal for engaged clients.",
    dataProcessed: "Account credentials and project files managed separately under client agreements.",
    location: LEGAL_META.placeholders.webhookOperator,
    status: "External link only",
  },
  {
    name: "Enquiry Webhook Endpoint (ENQUIRY_WEBHOOK_URL, optional)",
    purpose: "Optional server-side forwarding of submitted project enquiries.",
    dataProcessed: "Reference ID, name, phone/email, project type, location, description, timestamp.",
    location: LEGAL_META.placeholders.webhookOperator,
    status: "Optional / env-configured",
  },
  {
    name: "WhatsApp / YouTube / Threads",
    purpose: "Optional user-initiated messaging and social media links.",
    dataProcessed: "Data collected directly by Meta/Google only when a visitor clicks out to those platforms.",
    location: "Global / United States",
    status: "External links only",
  },
  {
    name: "Google Fonts (via next/font/google)",
    purpose: "Typography rendering (Barlow Condensed, Manrope, IBM Plex Mono).",
    dataProcessed: "Served via Next.js build-time font optimization.",
    location: "Hosted with application",
    status: "Self-hosted at build time",
  },
];
