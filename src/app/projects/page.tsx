import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { TextReveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Design Studio 16's architectural, interior, urban design, commercial, and residential portfolio indexed from original studio project folders.",
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const initialCategory = params.category ?? "all";

  return (
    <>
      <section className="ds16-surface-page-hero-ivory pt-10 pb-8 md:pt-14 md:pb-10">
        <div className="ds16-container">
          {/* Compact editorial page introduction */}
          <header className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <TextReveal as="p" variant="eyebrow" immediate delay={0.04} className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#DF6A34]">
                PORTFOLIO / ARCHIVE
              </TextReveal>
              <TextReveal as="h1" variant="hero" immediate clipReveal delay={0.1} className="font-display mt-2 text-[clamp(2.5rem,5vw,4.25rem)] font-bold uppercase leading-[0.95] text-[#0B0B0D]">
                Selected Projects.
              </TextReveal>
            </div>
            <TextReveal as="p" variant="body" immediate delay={0.18} className="max-w-md text-sm leading-relaxed text-[#242424] md:text-right">
              The complete archive of Design Studio 16&apos;s architectural,
              interior, and urban design work, preserved at original proportion.
            </TextReveal>
          </header>
        </div>
      </section>

      <section className="ds16-surface-projects pt-2 pb-16 md:pb-24">
        <div className="ds16-container">
          <ProjectsExplorer initialCategory={initialCategory} />
        </div>
      </section>

      <section className="ds16-surface-cta-strip py-12 md:py-16">
        <div className="ds16-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
              New Commissions
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold uppercase text-[#0B0B0D] sm:text-4xl">
              Planning an Architectural or Interior Project?
            </h2>
          </div>
          <a
            href="/contact#enquiry-form"
            className="inline-flex items-center gap-2 bg-[#0B0B0D] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#DF6A34]"
          >
            Discuss Your Project
          </a>
        </div>
      </section>
    </>
  );
}
