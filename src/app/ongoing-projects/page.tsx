import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getOngoingProjects, type ProjectRecord } from "@/data/projects";
import { ONGOING_EDITORIAL_CONFIG } from "@/data/portfolioLayout";
import { FeaturedProject } from "@/components/portfolio/FeaturedProject";
import { OngoingProjectGroup } from "@/components/portfolio/OngoingProjectGroup";
import { TextReveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "Ongoing Projects",
  description:
    "Active architectural, commercial, residential, and interior commissions currently in progress at Design Studio 16.",
};

export default function OngoingProjectsPage() {
  const ongoing = getOngoingProjects();

  const featured =
    ongoing.find((p) => p.folderId === ONGOING_EDITORIAL_CONFIG.featuredProjectId) ??
    null;

  // Group verified active projects strictly by their actual verified status
  const statusGroups: { status: string; projects: ProjectRecord[] }[] =
    ONGOING_EDITORIAL_CONFIG.statusOrder
      .map((status) => ({
        status: status as string,
        projects: ongoing.filter((p) => p.status === status),
      }))
      .filter((group) => group.projects.length > 0);

  // Include any verified active status not listed in statusOrder (defensive)
  const knownStatuses = new Set<string>(ONGOING_EDITORIAL_CONFIG.statusOrder);
  const extraStatuses = Array.from(
    new Set(
      ongoing
        .map((p) => p.status)
        .filter((s): s is string => s !== null && !knownStatuses.has(s))
    )
  );
  for (const status of extraStatuses) {
    statusGroups.push({
      status,
      projects: ongoing.filter((p) => p.status === status),
    });
  }

  return (
    <>
      <section className="ds16-surface-page-hero-ivory pt-10 pb-8 md:pt-14 md:pb-10">
        <div className="ds16-container">
          {/* Compact editorial introduction */}
          <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <TextReveal as="p" variant="eyebrow" immediate delay={0.04} className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#DF6A34]">
                CURRENT COMMISSIONS
              </TextReveal>
              <TextReveal as="h1" variant="hero" immediate clipReveal delay={0.1} className="font-display mt-2 text-[clamp(2.5rem,5vw,4.25rem)] font-bold uppercase leading-[0.95] text-[#0B0B0D]">
                Work in Progress.
              </TextReveal>
              <TextReveal as="p" variant="body" immediate delay={0.18} className="mt-3 text-base leading-relaxed text-[#242424]">
                Active architectural, commercial, residential, and interior
                commissions currently advancing through design, sanction, and
                site construction.
              </TextReveal>
            </div>

            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 self-start border-b border-[#0B0B0D] pb-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#0B0B0D] transition-colors hover:border-[#DF6A34] hover:text-[#DF6A34] md:self-auto"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span>Complete Portfolio</span>
            </Link>
          </header>
        </div>
      </section>

      <section className="ds16-surface-projects pt-2 pb-16 md:pb-24">
        <div className="ds16-container">
          {/* Verified status summary & quick jump links */}
          <nav
            aria-label="Filter ongoing projects by status"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#B9B5AF]/55 py-4 font-mono text-[11px] uppercase tracking-[0.1em]"
          >
            <span className="text-[#0B0B0D]">
              Total Active: {String(ongoing.length).padStart(2, "0")}
            </span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-[#B9B5AF] sm:inline-block" />
            {statusGroups.map((group) => (
              <a
                key={group.status}
                href={`#${group.status.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-[#77736E] transition-colors hover:text-[#DF6A34]"
              >
                {group.status}{" "}
                <span className="text-[#0B0B0D]">
                  ({String(group.projects.length).padStart(2, "0")})
                </span>
              </a>
            ))}
          </nav>

          {/* Featured Active Commission */}
          {featured && (
            <div className="mt-10 md:mt-14">
              <FeaturedProject
                project={featured}
                label="Featured Active Commission"
                layout="stacked"
                priority
                showAssetCount
              />
            </div>
          )}

          {/* Status-based groups */}
          <div className="mt-14 space-y-16 md:mt-20 md:space-y-24">
            {statusGroups.map((group, idx) => {
              // Avoid duplicating the featured card inside its own group if it's the only one;
              // otherwise show remaining projects cleanly so every active project is discoverable.
              const groupProjects: ProjectRecord[] =
                featured && group.projects.length > 1
                  ? group.projects.filter((p) => p.slug !== featured.slug)
                  : group.projects;

              return (
                <OngoingProjectGroup
                  key={group.status}
                  index={String(idx + 1).padStart(2, "0")}
                  status={group.status}
                  projects={groupProjects}
                  featureFirst={false}
                  priorityFirst={!featured && idx === 0}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="ds16-surface-cta-strip py-12 md:py-16">
        <div className="ds16-container flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#77736E]">
            Showing verified active records only — no estimated completion dates
            or simulated milestones.
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 bg-[#0B0B0D] px-5 py-3 font-mono text-xs uppercase tracking-[0.1em] text-[#FFFFFF] transition-colors hover:bg-[#DF6A34]"
          >
            <span>Explore All Projects</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
