import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
} from "lucide-react";
import {
  ALL_BLOGS,
  estimateWordCount,
  formatBlogDate,
  getAdjacentBlogs,
  getBlogBySlug,
  getRelatedBlogs,
} from "@/data/blogs";
import { STUDIO_INFO } from "@/data/studio";
import { TextReveal } from "@/components/motion";

const BASE_URL = "https://designstudio16.co.in";

export function generateStaticParams() {
  return ALL_BLOGS.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) return { title: "Article Not Found" };

  return {
    title: blog.metaTitle,
    description: blog.metaDescription,
    keywords: [...blog.keywords, ...blog.tags, STUDIO_INFO.brandName, blog.geoFocus],
    authors: [{ name: STUDIO_INFO.principalNameShort }],
    alternates: {
      canonical: `/blogs/${blog.slug}`,
    },
    openGraph: {
      type: "article",
      url: `${BASE_URL}/blogs/${blog.slug}`,
      siteName: STUDIO_INFO.brandName,
      title: blog.metaTitle,
      description: blog.metaDescription,
      publishedTime: blog.publishedAt,
      modifiedTime: blog.updatedAt,
      authors: [STUDIO_INFO.principalNameShort],
      section: blog.category,
      tags: blog.tags,
      images: [
        {
          url: blog.image,
          width: 1200,
          height: 675,
          alt: blog.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.metaTitle,
      description: blog.metaDescription,
      images: [blog.image],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) notFound();

  const { prev, next } = getAdjacentBlogs(slug);
  const related = getRelatedBlogs(blog, 3);
  const wordCount = estimateWordCount(blog);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    alternativeHeadline: blog.metaTitle,
    description: blog.metaDescription,
    image: [`${BASE_URL}${blog.image}`],
    datePublished: blog.publishedAt,
    dateModified: blog.updatedAt,
    inLanguage: "en-IN",
    wordCount,
    articleSection: blog.category,
    keywords: blog.keywords.join(", "),
    spatialCoverage: {
      "@type": "Place",
      name: blog.geoFocus,
    },
    about: blog.entities.map((entity) => ({
      "@type": "Thing",
      name: entity,
    })),
    author: {
      "@type": "Person",
      name: STUDIO_INFO.principalNameShort,
      jobTitle: "Principal Architect (B.E., B. Arch.)",
      url: `${BASE_URL}/studio`,
      worksFor: {
        "@type": "Organization",
        name: STUDIO_INFO.brandName,
        url: BASE_URL,
      },
    },
    publisher: {
      "@type": "Organization",
      name: STUDIO_INFO.brandName,
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}${STUDIO_INFO.assets.logoLight}`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE_URL}/blogs/${blog.slug}`,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: blog.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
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
      {
        "@type": "ListItem",
        position: 3,
        name: blog.title,
        item: `${BASE_URL}/blogs/${blog.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Article Hero Header */}
      <section className="ds16-surface-page-hero pt-10 pb-10 md:pt-14 md:pb-12">
        <div className="ds16-container">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#77736E]"
          >
            <Link href="/" className="hover:text-[#DF6A34]">
              Home
            </Link>
            <span>/</span>
            <Link href="/blogs" className="hover:text-[#DF6A34]">
              Blogs
            </Link>
            <span>/</span>
            <span className="text-[#0B0B0D]">{blog.category}</span>
          </nav>

          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[#77736E] hover:text-[#DF6A34]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to All 30 Guides
          </Link>

          <div className="mt-6 max-w-4xl">
            <TextReveal
              as="p"
              variant="eyebrow"
              immediate
              delay={0.04}
              className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]"
            >
              Guide {String(blog.id).padStart(2, "0")} · {blog.category}
            </TextReveal>
            <TextReveal
              as="h1"
              variant="hero"
              immediate
              clipReveal
              delay={0.1}
              className="font-display mt-3 text-[clamp(2.25rem,4.6vw,3.9rem)] font-bold uppercase leading-[0.98] text-[#0B0B0D]"
            >
              {blog.title}
            </TextReveal>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#242424] md:text-lg">
              {blog.excerpt}
            </p>

            {/* Metadata strip */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#B9B5AF]/60 pt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#77736E]">
              <span>
                By{" "}
                <strong className="font-medium text-[#0B0B0D]">
                  {STUDIO_INFO.principalNameShort}
                </strong>
              </span>
              <time dateTime={blog.publishedAt}>
                Published {formatBlogDate(blog.publishedAt)}
              </time>
              <time dateTime={blog.updatedAt}>
                Updated {formatBlogDate(blog.updatedAt)}
              </time>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {blog.readTimeMinutes} min read
              </span>
              <span className="inline-flex items-center gap-1 text-[#242424]">
                <MapPin className="h-3.5 w-3.5 text-[#DF6A34]" /> {blog.geoFocus}
              </span>
            </div>
          </div>

          {/* Dedicated Hero Image — uncropped natural proportions */}
          <figure className="mt-8 ds16-media-mat p-2 md:p-3">
            <img
              src={blog.image}
              alt={blog.imageAlt}
              width={1400}
              height={788}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="block h-auto w-full object-contain object-center"
            />
            <figcaption className="mt-2.5 px-1 font-mono text-[11px] text-[#77736E]">
              {blog.imageCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Main Article Body */}
      <section className="ds16-service-band-even py-12 md:py-16">
        <div className="ds16-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sidebar: Table of Contents + Related Service */}
          <aside className="lg:col-span-3">
            <div className="space-y-6 lg:sticky lg:top-24">
              <nav
                aria-label="Article table of contents"
                className="ds16-glass-panel p-5"
              >
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#DF6A34]">
                  In This Guide
                </p>
                <ul className="mt-3 space-y-2.5 text-sm">
                  <li>
                    <a
                      href="#quick-answer"
                      className="text-[#242424] hover:text-[#DF6A34]"
                    >
                      Quick Answer
                    </a>
                  </li>
                  <li>
                    <a
                      href="#key-takeaways"
                      className="text-[#242424] hover:text-[#DF6A34]"
                    >
                      Key Takeaways
                    </a>
                  </li>
                  {blog.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-[#242424] hover:text-[#DF6A34]"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#faqs"
                      className="text-[#242424] hover:text-[#DF6A34]"
                    >
                      Frequently Asked Questions
                    </a>
                  </li>
                </ul>
              </nav>

              <div className="ds16-glass-panel p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#77736E]">
                  Related Practice Area
                </p>
                <p className="font-display mt-1 text-xl font-bold uppercase text-[#0B0B0D]">
                  {blog.relatedServiceTitle}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#77736E]">
                  Explore how Design Studio 16 delivers{" "}
                  {blog.relatedServiceTitle.toLowerCase()} across Nagpur &amp;
                  Vidarbha.
                </p>
                <Link
                  href={`/services#${blog.relatedServiceSlug}`}
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#DF6A34] hover:text-[#0B0B0D]"
                >
                  View Service <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Editorial Content */}
          <article className="space-y-10 lg:col-span-9 max-w-3xl">
            {/* AEO Quick Answer Box */}
            <div
              id="quick-answer"
              className="scroll-mt-24 border-l-4 border-[#DF6A34] bg-[#FFFFFF] p-6 shadow-sm"
            >
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#DF6A34]">
                Quick Answer / Summary
              </p>
              <p className="mt-2 text-base font-medium leading-relaxed text-[#0B0B0D]">
                {blog.quickAnswer}
              </p>
            </div>

            {/* Key Takeaways */}
            <div
              id="key-takeaways"
              className="scroll-mt-24 ds16-glass-panel p-6"
            >
              <h2 className="font-display text-2xl font-bold uppercase text-[#0B0B0D]">
                Key Takeaways
              </h2>
              <ul className="mt-4 space-y-2.5">
                {blog.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#242424]"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#DF6A34]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sections */}
            {blog.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 space-y-4"
              >
                <h2 className="font-display text-3xl font-bold uppercase leading-[1.08] text-[#0B0B0D]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-[1.75] text-[#242424]"
                  >
                    {p}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 border-l border-[#B9B5AF] pl-5">
                    {section.bullets.map((item) => (
                      <li
                        key={item}
                        className="text-sm leading-relaxed text-[#242424]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="my-6 overflow-x-auto border border-[#B9B5AF]/70 bg-[#FFFFFF]">
                    <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                      {section.table.caption && (
                        <caption className="border-b border-[#E8E2D8] bg-[#F4F1EB] px-4 py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.08em] text-[#77736E]">
                          {section.table.caption}
                        </caption>
                      )}
                      <thead>
                        <tr className="border-b border-[#B9B5AF]/70 bg-[#F4F1EB]/60">
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0B0B0D]"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="border-b border-[#E8E2D8] last:border-b-0"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 leading-relaxed ${
                                  cIdx === 0
                                    ? "font-semibold text-[#0B0B0D]"
                                    : "text-[#242424]"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.callout && (
                  <div className="mt-5 border border-[#DF6A34]/60 bg-[#F4F1EB] px-5 py-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#DF6A34]">
                      {section.callout.label}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#242424]">
                      {section.callout.text}
                    </p>
                  </div>
                )}
              </section>
            ))}

            {/* Frequently Asked Questions (AEO + FAQPage Schema) */}
            <section id="faqs" className="scroll-mt-24 pt-4">
              <h2 className="font-display text-3xl font-bold uppercase text-[#0B0B0D]">
                Frequently Asked Questions
              </h2>
              <div className="mt-5 space-y-3">
                {blog.faqs.map((faq, idx) => (
                  <details
                    key={faq.question}
                    open={idx === 0}
                    className="group ds16-glass-panel"
                  >
                    <summary className="cursor-pointer list-none px-5 py-4 font-semibold text-[#0B0B0D] flex items-center justify-between gap-4">
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-lg text-[#DF6A34] transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <div className="border-t border-[#E8E2D8] px-5 py-4 text-sm leading-relaxed text-[#242424]">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Tags & Entities */}
            <div className="border-t border-[#B9B5AF]/60 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#77736E]">
                Topics &amp; Regional Entities
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#B9B5AF]/80 bg-[#FFFFFF] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#242424]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* E-E-A-T Author Box */}
            <div className="ds16-glass-panel flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
              <img
                src={STUDIO_INFO.assets.principalPortrait}
                alt={STUDIO_INFO.principalNameShort}
                loading="lazy"
                decoding="async"
                width={584}
                height={784}
                className="h-auto w-24 shrink-0 border border-[#B9B5AF] bg-[#F4F1EB] object-contain"
              />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#DF6A34]">
                  Written &amp; Reviewed By
                </p>
                <p className="font-display mt-1 text-2xl font-bold uppercase text-[#0B0B0D]">
                  {STUDIO_INFO.principalNameShort} ({STUDIO_INFO.qualification})
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#242424]">
                  Principal Architect at Design Studio 16, Nagpur. Combining
                  engineering discipline with architectural clarity across
                  residential, commercial, hospitality, urban, and interior
                  projects in Vidarbha and Maharashtra.
                </p>
                <Link
                  href="/studio"
                  className="mt-3 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.08em] text-[#0B0B0D] hover:text-[#DF6A34]"
                >
                  About Design Studio 16 <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Consultation Strip */}
      <section className="ds16-surface-sand-band py-12 md:py-16">
        <div className="ds16-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase text-[#0B0B0D]">
              Need Guidance on Your Own Project?
            </h2>
            <p className="mt-1 text-sm text-[#242424]">
              Speak directly with Design Studio 16 in Khamla, Nagpur regarding
              planning, approvals, interiors, or construction oversight.
            </p>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(blog.relatedServiceTitle)}#enquiry-form`}
            className="inline-flex items-center gap-2 bg-[#0B0B0D] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#DF6A34]"
          >
            Discuss Your Project <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="ds16-section ds16-surface-principal">
          <div className="ds16-container">
            <h2 className="font-display text-3xl font-bold uppercase text-[#0B0B0D]">
              Related Guides
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blogs/${item.slug}`}
                  className="group ds16-glass-panel flex flex-col transition-colors hover:border-[#DF6A34]"
                >
                  <div className="bg-[#F4F1EB] p-1.5">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      width={640}
                      height={400}
                      className="block h-auto w-full object-contain object-center"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#DF6A34]">
                      {item.category}
                    </p>
                    <h3 className="font-display mt-2 text-xl font-bold uppercase leading-[1.1] text-[#0B0B0D] group-hover:text-[#DF6A34]">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Prev / Next */}
      <nav
        aria-label="Previous and next article"
        className="ds16-surface-credibility py-10"
      >
        <div className="ds16-container flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          {prev ? (
            <Link
              href={`/blogs/${prev.slug}`}
              className="inline-flex min-h-[44px] w-full min-w-0 items-center gap-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:text-[#0B0B0D] sm:w-auto sm:max-w-md"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="truncate">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link
              href={`/blogs/${next.slug}`}
              className="inline-flex min-h-[44px] w-full min-w-0 items-center justify-end gap-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:text-[#0B0B0D] sm:w-auto sm:max-w-md"
            >
              <span className="truncate">{next.title}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          ) : (
            <span />
          )}
        </div>
      </nav>
    </>
  );
}
