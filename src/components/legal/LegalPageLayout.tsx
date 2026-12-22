"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp, FileText, Printer } from "lucide-react";
import { LEGAL_DOCUMENTS, LEGAL_META, type TocItem } from "@/data/legal";

interface LegalPageLayoutProps {
  currentSlug: string;
  code: string;
  title: string;
  subtitle: string;
  readTime: string;
  toc: TocItem[];
  children: React.ReactNode;
}

export function LegalPageLayout({
  currentSlug,
  code,
  title,
  subtitle,
  readTime,
  toc,
  children,
}: LegalPageLayoutProps) {
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? "");
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    if (toc.length === 0) return;
    const elements = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-100px 0px -65% 0px", threshold: 0.01 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [toc]);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const otherDocs = LEGAL_DOCUMENTS.filter((doc) => doc.slug !== currentSlug);

  return (
    <div className="ds16-legal-page">
      {/* Page Hero */}
      <section className="ds16-surface-page-hero border-b border-[#B9B5AF]/45 py-12 md:py-16 print:border-b print:border-black print:bg-white print:py-6">
        <div className="ds16-container">
          <nav
            aria-label="Breadcrumb"
            className="font-mono mb-6 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-[#77736E] print:hidden"
          >
            <Link href="/" className="hover:text-[#0B0B0D]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#77736E]">Legal &amp; Compliance</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#0B0B0D]">{title}</span>
          </nav>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
                {code} · Legal &amp; Compliance · {LEGAL_META.brandName}
              </p>
              <h1 className="font-display mt-2.5 text-[clamp(2.5rem,5vw,4.15rem)] font-bold uppercase leading-[0.96] text-[#0B0B0D]">
                {title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#242424]">
                {subtitle}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3 print:hidden">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 border border-[#0B0B0D] bg-[#FFFFFF] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-[#0B0B0D] transition-colors hover:bg-[#0B0B0D] hover:text-[#FFFFFF]"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[#B9B5AF]/60 pt-5 text-xs sm:grid-cols-4">
            <div>
              <dt className="font-mono uppercase tracking-[0.1em] text-[#77736E]">
                Effective Date
              </dt>
              <dd className="mt-1 font-semibold text-[#0B0B0D]">
                {LEGAL_META.effectiveDate}
              </dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-[0.1em] text-[#77736E]">
                Last Updated
              </dt>
              <dd className="mt-1 font-semibold text-[#0B0B0D]">
                {LEGAL_META.lastUpdated}
              </dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-[0.1em] text-[#77736E]">
                Version
              </dt>
              <dd className="mt-1 font-semibold text-[#0B0B0D]">
                v{LEGAL_META.policyVersion}
              </dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-[0.1em] text-[#77736E]">
                Estimated Read
              </dt>
              <dd className="mt-1 font-semibold text-[#0B0B0D]">{readTime}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Main Content + Sticky ToC */}
      <section className="ds16-surface-white-band py-12 md:py-16 print:bg-white print:py-6">
        <div className="ds16-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Sidebar ToC (Desktop sticky, Mobile collapsible) */}
          <aside className="lg:col-span-4 xl:col-span-3 print:hidden">
            {/* Mobile collapsible ToC */}
            <div className="ds16-glass-panel lg:hidden">
              <button
                type="button"
                aria-expanded={mobileTocOpen}
                onClick={() => setMobileTocOpen((prev) => !prev)}
                className="flex w-full items-center justify-between px-4 py-3 font-mono text-xs uppercase tracking-[0.1em] text-[#0B0B0D]"
              >
                <span>Contents ({toc.length})</span>
                {mobileTocOpen ? (
                  <ChevronUp className="h-4 w-4 text-[#DF6A34]" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#DF6A34]" />
                )}
              </button>
              {mobileTocOpen && (
                <nav
                  aria-label="Table of contents"
                  className="border-t border-[#B9B5AF]/50 px-4 py-3"
                >
                  <ol className="space-y-2 text-sm">
                    {toc.map((item, idx) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={() => setMobileTocOpen(false)}
                          className="flex items-start gap-2 text-[#242424] hover:text-[#DF6A34]"
                        >
                          <span className="font-mono mt-0.5 text-[11px] text-[#77736E]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{item.label}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </div>

            {/* Desktop sticky ToC */}
            <div className="hidden lg:sticky lg:top-24 lg:block">
              <div className="ds16-glass-panel ds16-corner-ticks p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#DF6A34]">
                  On This Page
                </p>
                <nav aria-label="Table of contents" className="mt-4">
                  <ol className="space-y-2 border-l border-[#B9B5AF]/60 text-[13px]">
                    {toc.map((item, idx) => {
                      const active = activeId === item.id;
                      return (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className={`-ml-[1px] flex items-start gap-2 border-l-2 py-1 pl-3 leading-snug transition-colors ${
                              active
                                ? "border-[#DF6A34] font-semibold text-[#0B0B0D]"
                                : "border-transparent text-[#77736E] hover:border-[#0B0B0D]/40 hover:text-[#0B0B0D]"
                            }`}
                          >
                            <span className="font-mono mt-0.5 shrink-0 text-[10px] opacity-75">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span>{item.label}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              </div>

              <div className="mt-5 border border-[#B9B5AF]/60 bg-[#F4F1EB] p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#77736E]">
                  Verification Notice
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#242424]">
                  Bracketed entries such as{" "}
                  <span className="font-mono text-[11px] font-medium text-[#0B0B0D]">
                    [... — TO BE VERIFIED]
                  </span>{" "}
                  indicate business-specific statutory details awaiting final
                  confirmation and legal review prior to production reliance.
                </p>
                <Link
                  href="/data-protection-and-grievance-redressal#privacy-request"
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#DF6A34] hover:text-[#0B0B0D]"
                >
                  <span>Submit Privacy Request</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Policy Article */}
          <article className="ds16-legal-prose lg:col-span-8 xl:col-span-9 print:col-span-12">
            {children}
          </article>
        </div>
      </section>

      {/* Cross-navigation to other legal documents */}
      <section className="ds16-surface-sand-band border-t border-[#B9B5AF]/50 py-14 print:hidden">
        <div className="ds16-container">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#DF6A34]">
                Legal &amp; Compliance Directory
              </p>
              <h2 className="font-display mt-1 text-3xl font-bold uppercase text-[#0B0B0D]">
                Related Policies &amp; Notices
              </h2>
            </div>
            <Link
              href="/contact"
              className="font-mono text-xs uppercase tracking-[0.08em] text-[#0B0B0D] underline underline-offset-4 hover:text-[#DF6A34]"
            >
              Contact Studio
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherDocs.map((doc) => (
              <Link
                key={doc.slug}
                href={doc.href}
                className="group ds16-glass-panel flex flex-col justify-between p-5 transition-colors hover:border-[#DF6A34]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#DF6A34]">
                      {doc.code}
                    </span>
                    <FileText className="h-4 w-4 text-[#77736E] transition-colors group-hover:text-[#DF6A34]" />
                  </div>
                  <h3 className="font-display mt-2 text-xl font-bold uppercase text-[#0B0B0D] group-hover:text-[#DF6A34]">
                    {doc.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#77736E]">
                    {doc.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#0B0B0D]">
                  <span>Read Policy</span>
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
