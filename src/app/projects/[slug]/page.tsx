import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  ALL_PROJECTS,
  getAdjacentProjects,
  getProjectBySlug,
  getRelatedProjects,
  isVideoFile,
  toAssetUrl,
} from "@/data/projects";
import { UncroppedMedia } from "@/components/UncroppedMedia";

export function generateStaticParams() {
  return ALL_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} (${project.folderId})`,
    description: `${project.title} — ${project.categoryName}${
      project.location ? ` in ${project.location}` : ""
    }. Architectural portfolio collection by Design Studio 16.`,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);
  const related = getRelatedProjects(project, 3);

  return (
    <>
      <section className="border-b border-[#B9B5AF] bg-[#F4F1EB] py-12 md:py-20">
        <div className="ds16-container">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[#77736E] hover:text-[#DF6A34]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Projects
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
                {project.categoryName} · Folder ID {project.folderId}
              </p>
              <h1 className="font-display mt-3 text-[clamp(2.5rem,5vw,4.25rem)] font-bold uppercase leading-[0.95] text-[#0B0B0D]">
                {project.title}
              </h1>
            </div>

            <div className="border-t border-[#B9B5AF] pt-4 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
              <dl className="grid grid-cols-2 gap-4 font-mono text-xs">
                <div>
                  <dt className="uppercase text-[#77736E]">Identifier</dt>
                  <dd className="mt-1 text-[#0B0B0D]">{project.folderId}</dd>
                </div>
                <div>
                  <dt className="uppercase text-[#77736E]">Category</dt>
                  <dd className="mt-1 text-[#0B0B0D]">{project.categoryName}</dd>
                </div>
                {project.location && (
                  <div>
                    <dt className="uppercase text-[#77736E]">Location</dt>
                    <dd className="mt-1 text-[#0B0B0D]">{project.location}</dd>
                  </div>
                )}
                {project.status && (
                  <div>
                    <dt className="uppercase text-[#77736E]">Status</dt>
                    <dd className="mt-1 text-[#DF6A34]">{project.status}</dd>
                  </div>
                )}
                <div>
                  <dt className="uppercase text-[#77736E]">Media Count</dt>
                  <dd className="mt-1 text-[#0B0B0D]">
                    {project.mediaFiles.length} files
                  </dd>
                </div>
                <div>
                  <dt className="uppercase text-[#77736E]">Directory</dt>
                  <dd className="mt-1 break-all text-[#242424]">
                    {project.folderPath}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {project.verificationNote && (
            <div className="mt-8 border border-[#DF6A34] bg-[#FFFFFF] px-5 py-4 text-sm text-[#242424]">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#DF6A34]">
                Verification Note:{" "}
              </span>
              {project.verificationNote}
            </div>
          )}
        </div>
      </section>

      <section className="ds16-section border-b border-[#B9B5AF] bg-[#FFFFFF]">
        <div className="ds16-container space-y-10">
          {project.mediaFiles.map((file, idx) => {
            const video = isVideoFile(file);
            return (
              <figure
                key={file.sha256 + file.path}
                className="border border-[#E8E2D8] bg-[#F4F1EB] p-2 sm:p-4"
              >
                <UncroppedMedia
                  src={toAssetUrl(file.path)}
                  alt={`${project.title} — Media ${idx + 1} (${file.filename})`}
                  dimensions={file.dimensions}
                  priority={idx === 0}
                  isVideo={video}
                />
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[11px] text-[#77736E]">
                  <span>
                    {String(idx + 1).padStart(2, "0")} / {file.filename}
                  </span>
                  <span>
                    {file.dimensions
                      ? `${file.dimensions.width} × ${file.dimensions.height} px`
                      : file.extension.toUpperCase()}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <section className="border-b border-[#B9B5AF] bg-[#E8E2D8] py-12">
        <div className="ds16-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase text-[#0B0B0D]">
              Planning a Similar Project?
            </h2>
            <p className="mt-1 text-sm text-[#242424]">
              Discuss your site, requirements, and timeline with Design Studio 16.
            </p>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(project.categoryName)}#enquiry-form`}
            className="inline-flex items-center gap-2 bg-[#0B0B0D] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#DF6A34]"
          >
            Discuss Your Project <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {related.length > 0 && (
        <section className="ds16-section border-b border-[#B9B5AF] bg-[#F4F1EB]">
          <div className="ds16-container">
            <h2 className="font-display text-3xl font-bold uppercase text-[#0B0B0D]">
              Related Projects
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group block border border-[#B9B5AF] bg-[#FFFFFF] p-3 hover:border-[#DF6A34]"
                >
                  {item.coverImage && (
                    <div className="bg-[#F4F1EB] p-1">
                      <UncroppedMedia
                        src={toAssetUrl(item.coverImage.path)}
                        alt={item.title}
                        dimensions={item.coverImage.dimensions}
                      />
                    </div>
                  )}
                  <p className="font-mono mt-3 text-xs uppercase text-[#77736E]">
                    {item.folderId} · {item.categoryName}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-semibold uppercase text-[#0B0B0D] group-hover:text-[#DF6A34]">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <nav
        aria-label="Previous and next project"
        className="bg-[#FFFFFF] py-8"
      >
        <div className="ds16-container flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0D] hover:text-[#DF6A34]"
            >
              <ArrowLeft className="h-4 w-4" /> {prev.folderId} — {prev.title}
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0D] hover:text-[#DF6A34]"
            >
              {next.folderId} — {next.title} <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <span />
          )}
        </div>
      </nav>
    </>
  );
}
