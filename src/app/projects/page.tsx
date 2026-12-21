import type { Metadata } from "next";
import { ASSET_INDEX_SUMMARY } from "@/data/projects";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";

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
      <section className="border-b border-[#B9B5AF] bg-[#F4F1EB] py-14 md:py-24">
        <div className="ds16-container">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
            Portfolio Archive
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] text-[#0B0B0D]">
            Projects
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#242424]">
            Every project collection below maps directly to its preserved
            studio directory ({ASSET_INDEX_SUMMARY.ds16_project_folders}{" "}
            categorized folders and{" "}
            {ASSET_INDEX_SUMMARY.legacy_project_folders} archive folders), with
            original uncropped photography.
          </p>
        </div>
      </section>

      <section className="ds16-section bg-[#F4F1EB]">
        <div className="ds16-container">
          <ProjectsExplorer initialCategory={initialCategory} />
        </div>
      </section>
    </>
  );
}
