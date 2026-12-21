import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getOngoingProjects, toAssetUrl } from "@/data/projects";
import { UncroppedMedia } from "@/components/UncroppedMedia";

export const metadata: Metadata = {
  title: "Ongoing Projects",
  description:
    "Active architectural, commercial, residential, and interior commissions currently in progress at Design Studio 16.",
};

export default function OngoingProjectsPage() {
  const ongoing = getOngoingProjects();

  return (
    <>
      <section className="border-b border-[#B9B5AF] bg-[#F4F1EB] py-14 md:py-24">
        <div className="ds16-container">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
            Active Commissions
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] text-[#0B0B0D]">
            Ongoing Projects
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#242424]">
            Verified projects currently in design development, municipal
            sanction, or active site construction.
          </p>
        </div>
      </section>

      <section className="ds16-section bg-[#FFFFFF]">
        <div className="ds16-container space-y-12">
          {ongoing.map((project, idx) => (
            <article
              key={project.slug}
              className="grid grid-cols-1 gap-8 border border-[#B9B5AF] bg-[#F4F1EB] p-5 sm:p-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.08em]">
                  <span className="bg-[#DF6A34] px-2.5 py-1 text-[#FFFFFF]">
                    {project.status}
                  </span>
                  <span className="text-[#77736E]">
                    ID {project.folderId} · {project.categoryName}
                  </span>
                </div>

                <h2 className="font-display mt-4 text-3xl font-bold uppercase text-[#0B0B0D] sm:text-4xl">
                  {project.title}
                </h2>

                {project.location && (
                  <p className="font-mono mt-2 text-xs uppercase tracking-[0.08em] text-[#77736E]">
                    Location: {project.location}
                  </p>
                )}

                <p className="font-mono mt-4 text-xs text-[#77736E]">
                  {project.mediaFiles.length} preserved media file
                  {project.mediaFiles.length === 1 ? "" : "s"} in folder{" "}
                  {project.folderPath}
                </p>

                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-6 inline-flex items-center gap-2 bg-[#0B0B0D] px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-[#FFFFFF] transition-colors hover:bg-[#DF6A34]"
                >
                  Inspect Project Gallery <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="lg:col-span-7">
                {project.coverImage && (
                  <Link
                    href={`/projects/${project.slug}`}
                    className="block border border-[#B9B5AF] bg-[#FFFFFF] p-2"
                  >
                    <UncroppedMedia
                      src={toAssetUrl(project.coverImage.path)}
                      alt={`${project.title} — ${project.status ?? "Ongoing"}`}
                      dimensions={project.coverImage.dimensions}
                      priority={idx < 2}
                    />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
