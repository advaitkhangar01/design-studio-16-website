import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import { SERVICES } from "@/data/services";
import {
  ASSET_INDEX_SUMMARY,
  getFeaturedProjects,
  getOngoingProjects,
  toAssetUrl,
} from "@/data/projects";
import { UncroppedMedia } from "@/components/UncroppedMedia";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ScrollDepthTracker } from "@/components/ScrollDepthTracker";

export default function HomePage() {
  const heroImage = STUDIO_INFO.assets.heroImages[0];
  const introImage = STUDIO_INFO.assets.heroImages[1];
  const featuredProjects = getFeaturedProjects();
  const ongoingProjects = getOngoingProjects().slice(0, 4);

  return (
    <>
      <ScrollDepthTracker />

      {/* SECTION 01 — IMMERSIVE HERO */}
      <section className="border-b border-[#B9B5AF] bg-[#F4F1EB] pt-10 pb-16 md:pt-14 md:pb-24">
        <div className="ds16-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
                {STUDIO_INFO.descriptor}
              </p>
              <h1 className="font-display mt-4 text-[clamp(3rem,6.4vw,5.5rem)] font-bold uppercase leading-[0.94] text-[#0B0B0D]">
                Architecture Built Around Purpose, Proportion &amp; Context
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-[#242424]">
                Led by{" "}
                <span className="font-semibold text-[#0B0B0D]">
                  {STUDIO_INFO.principalArchitect}
                </span>
                , Design Studio 16 delivers residential, commercial, urban, and
                interior environments from concept through execution.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact#enquiry-form"
                  className="inline-flex items-center justify-center bg-[#0B0B0D] px-6 py-3.5 text-sm font-semibold tracking-[0.02em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#DF6A34]"
                >
                  Discuss Your Project
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center border border-[#0B0B0D] bg-transparent px-6 py-3.5 text-sm font-semibold tracking-[0.02em] text-[#0B0B0D] transition-colors duration-200 hover:bg-[#E8E2D8]"
                >
                  Explore Projects
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 border border-[#B9B5AF] bg-[#FFFFFF] p-2 sm:p-3">
            <UncroppedMedia
              src={heroImage.src}
              alt={heroImage.alt}
              dimensions={{ width: heroImage.width, height: heroImage.height }}
              priority
            />
          </div>
        </div>
      </section>

      {/* SECTION 02 — STUDIO INTRODUCTION */}
      <section className="ds16-section border-b border-[#B9B5AF] bg-[#FFFFFF]">
        <div className="ds16-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#77736E]">
              01 / The Practice
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.25rem,4.5vw,4rem)] font-bold uppercase leading-[0.98] text-[#0B0B0D]">
              {STUDIO_INFO.philosophy.heading}
            </h2>
            <div className="mt-5 space-y-4 text-base text-[#242424]">
              {STUDIO_INFO.philosophy.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Link
              href="/studio"
              className="mt-7 inline-flex items-center gap-2 border-b border-[#0B0B0D] pb-1 text-sm font-semibold text-[#0B0B0D] transition-colors hover:border-[#DF6A34] hover:text-[#DF6A34]"
            >
              Read About the Studio <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <div className="border border-[#E8E2D8] bg-[#F4F1EB] p-2 sm:p-3">
              <UncroppedMedia
                src={introImage.src}
                alt={introImage.alt}
                dimensions={{ width: introImage.width, height: introImage.height }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — SELECTED PROJECTS */}
      <section className="ds16-section border-b border-[#B9B5AF] bg-[#F4F1EB]">
        <div className="ds16-container">
          <div className="flex flex-col justify-between gap-6 border-b border-[#B9B5AF] pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
                02 / Selected Work
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.25rem,4.5vw,4rem)] font-bold uppercase leading-[0.98] text-[#0B0B0D]">
                Verified Portfolio Works
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 self-start border border-[#0B0B0D] px-5 py-3 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#0B0B0D] hover:text-[#FFFFFF] md:self-auto"
            >
              View All Projects <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12">
            {featuredProjects.map((project, idx) => {
              const isWide = idx % 3 === 0;
              return (
                <article
                  key={project.slug}
                  className={isWide ? "md:col-span-7" : "md:col-span-5"}
                >
                  <Link href={`/projects/${project.slug}`} className="group block">
                    <div className="border border-[#B9B5AF]/80 bg-[#FFFFFF] p-2 transition-colors duration-200 group-hover:border-[#DF6A34]">
                      {project.coverImage && (
                        <UncroppedMedia
                          src={toAssetUrl(project.coverImage.path)}
                          alt={`${project.title} — ${project.categoryName}`}
                          dimensions={project.coverImage.dimensions}
                        />
                      )}
                    </div>
                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#77736E]">
                          {project.folderId} · {project.categoryName}
                        </p>
                        <h3 className="font-display mt-1 text-2xl font-semibold uppercase text-[#0B0B0D] transition-colors group-hover:text-[#DF6A34] sm:text-3xl">
                          {project.title}
                        </h3>
                      </div>
                      {project.location && (
                        <span className="font-mono shrink-0 text-xs text-[#77736E]">
                          {project.location}
                        </span>
                      )}
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04 — DESIGN EXPERTISE */}
      <section className="ds16-section border-b border-[#B9B5AF] bg-[#FFFFFF]">
        <div className="ds16-container">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
              03 / Design Expertise
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.25rem,4.5vw,4rem)] font-bold uppercase leading-[0.98] text-[#0B0B0D]">
              Capabilities Across Typologies
            </h2>
            <p className="mt-4 text-base text-[#77736E]">
              Integrated architectural, interior, urban, and sanction services
              structured around site realities and client goals.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services#${service.slug}`}
                className="group flex flex-col justify-between border border-[#B9B5AF] bg-[#F4F1EB] p-6 transition-colors duration-200 hover:border-[#DF6A34]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-[#77736E]">
                    <span>{service.number}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#0B0B0D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#DF6A34]" />
                  </div>
                  <h3 className="font-display mt-4 text-3xl font-semibold uppercase text-[#0B0B0D]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#242424]">
                    {service.summary}
                  </p>
                </div>
                <div className="mt-6 border border-[#E8E2D8] bg-[#FFFFFF] p-1.5">
                  <UncroppedMedia
                    src={service.image}
                    alt={service.title}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — DESIGN APPROACH */}
      <section className="ds16-section border-b border-[#B9B5AF] bg-[#E8E2D8]">
        <div className="ds16-container">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#77736E]">
              04 / Design Approach
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.25rem,4.5vw,4rem)] font-bold uppercase leading-[0.98] text-[#0B0B0D]">
              From Concept to Completion
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STUDIO_INFO.processStages.map((stage) => (
              <div
                key={stage.step}
                className="border-t-2 border-[#0B0B0D] bg-[#FFFFFF] p-6"
              >
                <p className="font-mono text-xs font-medium text-[#DF6A34]">
                  STAGE {stage.step}
                </p>
                <h3 className="font-display mt-3 text-2xl font-semibold uppercase text-[#0B0B0D]">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#242424]">
                  {stage.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — ONGOING PROJECTS */}
      <section className="ds16-section border-b border-[#B9B5AF] bg-[#FFFFFF]">
        <div className="ds16-container">
          <div className="flex flex-col justify-between gap-6 border-b border-[#B9B5AF] pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
                05 / Active Commissions
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.25rem,4.5vw,4rem)] font-bold uppercase leading-[0.98] text-[#0B0B0D]">
                Ongoing Projects
              </h2>
            </div>
            <Link
              href="/ongoing-projects"
              className="inline-flex items-center gap-2 self-start border border-[#0B0B0D] px-5 py-3 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#0B0B0D] hover:text-[#FFFFFF] md:self-auto"
            >
              All Ongoing Projects <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {ongoingProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group block border border-[#B9B5AF] bg-[#F4F1EB] p-4 transition-colors hover:border-[#DF6A34]"
              >
                {project.coverImage && (
                  <div className="bg-[#FFFFFF] p-2">
                    <UncroppedMedia
                      src={toAssetUrl(project.coverImage.path)}
                      alt={project.title}
                      dimensions={project.coverImage.dimensions}
                    />
                  </div>
                )}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#DF6A34]">
                      {project.status} · ID {project.folderId}
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-semibold uppercase text-[#0B0B0D] group-hover:text-[#DF6A34]">
                      {project.title}
                    </h3>
                  </div>
                  {project.location && (
                    <span className="font-mono text-xs text-[#77736E]">
                      {project.location}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — PRINCIPAL ARCHITECT */}
      <section className="ds16-section border-b border-[#B9B5AF] bg-[#F4F1EB]">
        <div className="ds16-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="border border-[#B9B5AF] bg-[#FFFFFF] p-3">
              <UncroppedMedia
                src={STUDIO_INFO.assets.principalPortrait}
                alt={STUDIO_INFO.principalArchitect}
                dimensions={{ width: 584, height: 784 }}
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
              06 / Practice Leadership
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.25rem,4.5vw,4rem)] font-bold uppercase leading-[0.98] text-[#0B0B0D]">
              {STUDIO_INFO.principalArchitect}
            </h2>
            <p className="font-mono mt-2 text-sm text-[#77736E]">
              {STUDIO_INFO.qualification} · Principal Architect
            </p>
            <div className="mt-6 space-y-4 text-base text-[#242424]">
              {STUDIO_INFO.principalBio.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <Link
              href="/studio"
              className="mt-7 inline-flex items-center gap-2 border-b border-[#0B0B0D] pb-1 text-sm font-semibold text-[#0B0B0D] transition-colors hover:border-[#DF6A34] hover:text-[#DF6A34]"
            >
              Studio Profile &amp; Credentials <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 08 — STUDIO & PROFESSIONAL CREDIBILITY */}
      <section className="border-b border-[#B9B5AF] bg-[#FFFFFF] py-14 md:py-20">
        <div className="ds16-container">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="border-l-2 border-[#DF6A34] pl-5">
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#77736E]">
                Verified Asset Archive
              </p>
              <p className="font-display mt-2 text-4xl font-bold text-[#0B0B0D]">
                {ASSET_INDEX_SUMMARY.ds16_project_folders} Categorized Folders
              </p>
              <p className="mt-2 text-sm text-[#242424]">
                Plus {ASSET_INDEX_SUMMARY.legacy_project_folders} preserved
                legacy project collections indexed directly from studio archives.
              </p>
            </div>
            <div className="border-l-2 border-[#0B0B0D] pl-5">
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#77736E]">
                Practice Base
              </p>
              <p className="font-display mt-2 text-4xl font-bold text-[#0B0B0D]">
                Nagpur, Maharashtra
              </p>
              <p className="mt-2 text-sm text-[#242424]">
                {STUDIO_INFO.addressFull}
              </p>
            </div>
            <div className="border-l-2 border-[#B9B5AF] pl-5">
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#77736E]">
                Client Collaboration
              </p>
              <p className="font-display mt-2 text-4xl font-bold text-[#0B0B0D]">
                Dedicated CRM Portal
              </p>
              <p className="mt-2 text-sm text-[#242424]">
                Existing clients can access active project updates via{" "}
                <a
                  href={STUDIO_INFO.crmPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4 hover:text-[#DF6A34]"
                >
                  crm.designstudio16.co.in
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — FINAL ENQUIRY SECTION */}
      <section className="ds16-section bg-[#F4F1EB]">
        <div className="ds16-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
              07 / Start a Conversation
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.5rem,4.8vw,4rem)] font-bold uppercase leading-[0.96] text-[#0B0B0D]">
              Let&apos;s Discuss Your Project.
            </h2>
            <p className="mt-4 text-base text-[#242424]">
              Share your site location, project typology, and requirements to
              schedule an initial architectural consultation.
            </p>
            <div className="mt-8 space-y-3 border-t border-[#B9B5AF] pt-6 text-sm">
              <p>
                <span className="font-mono text-xs uppercase text-[#77736E]">
                  Phone / WhatsApp:{" "}
                </span>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="font-semibold text-[#0B0B0D] hover:text-[#DF6A34]"
                >
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="font-mono text-xs uppercase text-[#77736E]">
                  Email:{" "}
                </span>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="font-semibold text-[#0B0B0D] hover:text-[#DF6A34]"
                >
                  {STUDIO_INFO.email}
                </a>
              </p>
              <p className="text-[#77736E]">{STUDIO_INFO.addressFull}</p>
            </div>
          </div>

          <div className="border border-[#B9B5AF] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7">
            <EnquiryForm compact />
          </div>
        </div>
      </section>
    </>
  );
}
