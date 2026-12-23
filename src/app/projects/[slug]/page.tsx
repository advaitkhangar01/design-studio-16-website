import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  ALL_PROJECTS,
  getAdjacentProjects,
  getProjectBySlug,
  getRelatedProjects,
  toAssetUrl,
} from "@/data/projects";
import { formatMediaSummary } from "@/data/galleryCaptions";
import { UncroppedMedia } from "@/components/UncroppedMedia";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";
import { TextReveal } from "@/components/motion";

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
    title: project.title,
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
  const mediaSummary = formatMediaSummary(project.mediaFiles);

  return (
    <>
      <section className="ds16-surface-page-hero pb-5 pt-7 md:pb-6 md:pt-9">
        <div className="ds16-container">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#77736E] transition-colors hover:text-[#DF6A34]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Projects
            </Link>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#77736E]">
              DS16 / {project.folderId}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <TextReveal
                as="p"
                variant="eyebrow"
                immediate
                delay={0.04}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#DF6A34]"
              >
                {project.categoryName}
                {project.location ? ` · ${project.location}` : ""}
              </TextReveal>
              <TextReveal
                as="h1"
                variant="hero"
                immediate
                clipReveal
                delay={0.1}
                className="font-display mt-1.5 text-[clamp(2.25rem,4.5vw,3.85rem)] font-bold uppercase leading-[0.94] text-[#0B0B0D]"
              >
                {project.title}
              </TextReveal>
            </div>

            <div className="border-t border-[#B9B5AF]/70 pt-3.5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              <dl className="grid grid-cols-1 gap-x-5 gap-y-3 min-[360px]:grid-cols-2 sm:grid-cols-4 lg:grid-cols-2">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#77736E]">
                    Category
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#0B0B0D]">
                    {project.categoryName}
                  </dd>
                </div>
                {project.location && (
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#77736E]">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#0B0B0D]">
                      {project.location}
                    </dd>
                  </div>
                )}
                {project.status && (
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#77736E]">
                      Status
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#DF6A34]">
                      {project.status}
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#77736E]">
                    Gallery
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#0B0B0D]">
                    {mediaSummary}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {project.verificationNote && (
            <div className="mt-5 border-l-2 border-[#DF6A34] bg-[#FFFFFF]/80 px-4 py-2.5 text-xs text-[#242424]">
              <span className="font-mono font-semibold uppercase tracking-[0.08em] text-[#DF6A34]">
                Note:{" "}
              </span>
              {project.verificationNote}
            </div>
          )}
        </div>
      </section>

      <section className="ds16-service-band-even pb-10 pt-3 md:pb-14 md:pt-4">
        <div className="ds16-container">
          <ProjectGallery
            projectTitle={project.title}
            projectCategory={project.categoryName}
            projectLocation={project.location}
            mediaFiles={project.mediaFiles}
          />
        </div>
      </section>

      <section className="ds16-surface-sand-band py-8 md:py-10">
        <div className="ds16-container flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold uppercase text-[#0B0B0D] md:text-3xl">
              Planning a Similar Project?
            </h2>
            <p className="mt-0.5 text-sm text-[#242424]">
              Discuss your site, requirements, and timeline with Design Studio 16.
            </p>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(project.categoryName)}#enquiry-form`}
            className="inline-flex shrink-0 items-center gap-2 bg-[#0B0B0D] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#DF6A34]"
          >
            Discuss Your Project <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {related.length > 0 && (
        <section className="ds16-surface-principal py-10 md:py-12">
          <div className="ds16-container">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-bold uppercase text-[#0B0B0D] md:text-3xl">
                Related Projects
              </h2>
              <Link
                href="/projects"
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#77736E] transition-colors hover:text-[#DF6A34]"
              >
                View All →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group ds16-glass-panel flex flex-col p-2.5 transition-colors hover:border-[#DF6A34]"
                >
                  {item.coverImage && (
                    <div className="ds16-media-mat p-1">
                      <UncroppedMedia
                        src={toAssetUrl(item.coverImage.path)}
                        alt={item.title}
                        dimensions={item.coverImage.dimensions}
                      />
                    </div>
                  )}
                  <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#77736E]">
                    {item.categoryName}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                  <h3 className="font-display mt-0.5 text-xl font-semibold uppercase text-[#0B0B0D] transition-colors group-hover:text-[#DF6A34]">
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
        className="ds16-surface-credibility py-6 md:py-8"
      >
        <div className="ds16-container grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-center">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="group flex flex-col items-start gap-0.5 text-[#FFFFFF]/90 transition-colors hover:text-[#FFFFFF]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FFFFFF]/75">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                Previous Project
              </span>
              <span className="font-display text-xl font-semibold uppercase leading-tight">
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group flex flex-col items-start gap-0.5 text-[#FFFFFF]/90 transition-colors hover:text-[#FFFFFF] sm:items-end sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FFFFFF]/75">
                Next Project
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="font-display text-xl font-semibold uppercase leading-tight">
                {next.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </div>
      </nav>
    </>
  );
}
