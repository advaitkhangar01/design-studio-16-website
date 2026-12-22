import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ALL_BLOGS } from "@/data/blogs";
import { STUDIO_INFO } from "@/data/studio";
import { BlogsExplorer } from "@/components/BlogsExplorer";
import { TextReveal } from "@/components/motion";

const BASE_URL = "https://designstudio16.co.in";

export const metadata: Metadata = {
  title: "Architecture & Interior Design Blogs — 30 Guides",
  description:
    "Explore 30 authoritative, research-backed guides on residential architecture, interior design, UDCPR Maharashtra, NMC/NIT building approvals, farmhouses, eco-resorts, and urban design across Nagpur and Vidarbha by Design Studio 16.",
  keywords: [
    "architecture blog Nagpur",
    "interior design guides India",
    "UDCPR Maharashtra blog",
    "NMC NIT building approval guide",
    "bungalow design Nagpur",
    "Design Studio 16 journal",
    "Ar Abhijit Madhao Gaulkar",
  ],
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    type: "website",
    url: `${BASE_URL}/blogs`,
    siteName: STUDIO_INFO.brandName,
    title: "Architecture & Interior Design Blogs | DESIGN STUDIO 16",
    description:
      "30 SEO, AEO, and GEO-optimized architectural and interior design guides for homeowners, builders, and institutions across Nagpur, Vidarbha, and Maharashtra.",
    images: [
      {
        url: "/assets/images/blogs/architect-in-nagpur-choosing-right-firm.jpg",
        width: 1200,
        height: 675,
        alt: "Design Studio 16 Architecture & Interior Design Journal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Architecture & Interior Design Blogs | DESIGN STUDIO 16",
    description:
      "30 authoritative guides on architecture, interiors, sanctions, farmhouses, and urban design in Nagpur & Maharashtra.",
    images: ["/assets/images/blogs/architect-in-nagpur-choosing-right-firm.jpg"],
  },
};

export default function BlogsPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Design Studio 16 Architecture & Interior Design Journal",
    description:
      "30 in-depth architectural, interior design, urban design, and regulatory guides authored by Design Studio 16 in Nagpur, Maharashtra.",
    url: `${BASE_URL}/blogs`,
    inLanguage: "en-IN",
    publisher: {
      "@type": "Organization",
      name: STUDIO_INFO.brandName,
      url: BASE_URL,
      address: {
        "@type": "PostalAddress",
        streetAddress: "104, A, Pande Layout, Khamla",
        addressLocality: "Nagpur",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: ALL_BLOGS.length,
      itemListElement: ALL_BLOGS.map((blog, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${BASE_URL}/blogs/${blog.slug}`,
        name: blog.title,
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blogs",
        item: `${BASE_URL}/blogs`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="ds16-surface-page-hero-ivory pt-10 pb-8 md:pt-14 md:pb-10">
        <div className="ds16-container">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#77736E]"
          >
            <Link href="/" className="hover:text-[#DF6A34]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#0B0B0D]">Blogs</span>
          </nav>

          <header className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <TextReveal
                as="p"
                variant="eyebrow"
                immediate
                delay={0.04}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#DF6A34]"
              >
                JOURNAL / {ALL_BLOGS.length} FIELD GUIDES
              </TextReveal>
              <TextReveal
                as="h1"
                variant="hero"
                immediate
                clipReveal
                delay={0.1}
                className="font-display mt-2 text-[clamp(2.5rem,5vw,4.25rem)] font-bold uppercase leading-[0.95] text-[#0B0B0D]"
              >
                Architecture Insights.
              </TextReveal>
            </div>
            <TextReveal
              as="p"
              variant="body"
              immediate
              delay={0.18}
              className="max-w-md text-sm leading-relaxed text-[#242424] md:text-right"
            >
              Practical, answer-first guides covering bungalow planning,
              interiors, UDCPR sanctions, farmhouses, and urban design across
              Nagpur, Vidarbha, and Maharashtra.
            </TextReveal>
          </header>
        </div>
      </section>

      <section className="ds16-surface-projects pt-2 pb-16 md:pb-24">
        <div className="ds16-container">
          <BlogsExplorer />
        </div>
      </section>

      <section className="ds16-surface-cta-strip py-12 md:py-16">
        <div className="ds16-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
              Speak With The Studio
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold uppercase text-[#0B0B0D] sm:text-4xl">
              Have a Plot, Brief, or Renovation Question?
            </h2>
          </div>
          <Link
            href="/contact#enquiry-form"
            className="inline-flex items-center gap-2 bg-[#0B0B0D] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#DF6A34]"
          >
            Book a Consultation <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
