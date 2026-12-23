import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  FolderKanban,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import { SERVICES } from "@/data/services";
import {
  ASSET_INDEX_SUMMARY,
  getOngoingProjects,
} from "@/data/projects";
import {
  getHomepageSelectedComposition,
  getProjectAspectRatio,
} from "@/data/portfolioLayout";
import { UncroppedMedia } from "@/components/UncroppedMedia";
import { HeroShowcase } from "@/components/HeroShowcase";
import { FeaturedProject } from "@/components/portfolio/FeaturedProject";
import { EditorialProjectCard } from "@/components/portfolio/EditorialProjectCard";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ScrollDepthTracker } from "@/components/ScrollDepthTracker";
import {
  ArchitecturalScaleBar,
  IsometricGridMotif,
  PROCESS_STAGE_IMAGES,
  ProcessStageIcon,
  ServiceIcon,
} from "@/components/ArchitecturalMotifs";
import {
  ArchitecturalRule,
  ArchitecturalSequence,
  ImageReveal,
  SectionReveal,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from "@/components/motion";

export default function HomePage() {
  const heroPlates = STUDIO_INFO.assets.heroImages;
  const introImage = STUDIO_INFO.assets.heroImages[1];
  const selectedComposition = getHomepageSelectedComposition();
  const ongoingProjects = getOngoingProjects().slice(0, 4);

  return (
    <>
      <ScrollDepthTracker />

      {/* SECTION 01 — IMMERSIVE FULL-BLEED HERO */}
      <HeroShowcase plates={heroPlates}>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <TextReveal as="p" variant="eyebrow" immediate delay={0.04} className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
              {STUDIO_INFO.descriptor}
            </TextReveal>
            <TextReveal
              as="h1"
              variant="hero"
              immediate
              clipReveal
              delay={0.12}
              className="font-display mt-3 text-[clamp(2.25rem,5.4vw,4.9rem)] font-bold uppercase leading-[0.95] text-[#FFFFFF] drop-shadow-[0_4px_24px_rgba(11,11,13,0.45)]"
            >
              Architecture Built Around Purpose, Proportion &amp; Context
            </TextReveal>
          </div>
          <div className="lg:col-span-4">
            <TextReveal as="p" variant="body" immediate delay={0.22} className="text-base leading-relaxed text-[#E8E2D8]">
              Led by{" "}
              <span className="font-semibold text-[#FFFFFF]">
                {STUDIO_INFO.principalArchitect}
              </span>
              , Design Studio 16 delivers residential, commercial, urban, and
              interior environments from concept through execution.
            </TextReveal>
            <TextReveal as="div" variant="cta" immediate delay={0.3} className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link
                href="/contact#enquiry-form"
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#DF6A34] px-6 py-3.5 text-sm font-semibold tracking-[0.02em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#0B0B0D] hover:shadow-[0_12px_24px_-12px_rgba(11,11,13,0.65)]"
              >
                <span>Discuss Your Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex min-h-[46px] items-center justify-center border border-[#FFFFFF]/65 bg-[#0B0B0D]/30 px-6 py-3.5 text-sm font-semibold tracking-[0.02em] text-[#FFFFFF] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0B0B0D]"
              >
                Explore Projects
              </Link>
            </TextReveal>
          </div>
        </div>
      </HeroShowcase>

      {/* SECTION 02 — STUDIO INTRODUCTION */}
      <section className="ds16-section ds16-surface-intro">
        <div className="ds16-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <TextReveal as="p" variant="eyebrow" className="font-mono text-xs uppercase tracking-[0.14em] text-[#77736E]">
              01 / The Practice
            </TextReveal>
            <TextReveal
              as="h2"
              variant="heading"
              clipReveal
              delay={0.08}
              className="font-display mt-3 text-[clamp(2.25rem,4.5vw,4rem)] font-bold uppercase leading-[0.98] text-[#0B0B0D]"
            >
              {STUDIO_INFO.philosophy.heading}
            </TextReveal>
            <TextReveal as="div" variant="body" delay={0.14} className="mt-5 space-y-4 text-base text-[#242424]">
              {STUDIO_INFO.philosophy.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </TextReveal>
            <TextReveal as="div" variant="cta" delay={0.2} className="mt-7 flex flex-wrap items-center gap-6">
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 border-b border-[#0B0B0D] pb-1 text-sm font-semibold text-[#0B0B0D] transition-colors hover:border-[#DF6A34] hover:text-[#DF6A34]"
              >
                Read About the Studio <ArrowUpRight className="h-4 w-4" />
              </Link>
              <ArchitecturalScaleBar className="hidden sm:block" />
            </TextReveal>
          </div>
          <div className="lg:col-span-7">
            <ImageReveal delay={0.12} className="ds16-media-mat ds16-corner-ticks p-2 sm:p-3">
              <UncroppedMedia
                src={introImage.src}
                alt={introImage.alt}
                dimensions={{ width: introImage.width, height: introImage.height }}
              />
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* SECTION 03 — SELECTED PROJECTS */}
      <section className="ds16-section ds16-surface-projects">
        <div className="ds16-container">
          {/* A. Compact editorial heading area */}
          <div className="flex flex-col justify-between gap-6 pb-7 md:flex-row md:items-end">
            <div className="max-w-xl">
              <TextReveal as="p" variant="eyebrow" className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
                02 / SELECTED WORK
              </TextReveal>
              <TextReveal
                as="h2"
                variant="heading"
                clipReveal
                delay={0.08}
                className="font-display mt-2.5 text-[clamp(2.35rem,4.6vw,4.1rem)] font-bold uppercase leading-[0.96] text-[#0B0B0D]"
              >
                Architecture in Practice.
              </TextReveal>
              <TextReveal as="p" variant="body" delay={0.14} className="mt-3 text-base leading-relaxed text-[#242424]">
                A curated selection of architectural, interior, and urban design
                works shaped by context, proportion, and craft.
              </TextReveal>
            </div>
            <div className="flex items-end gap-5">
              <IsometricGridMotif className="hidden md:block" />
              <TextReveal as="div" variant="cta" delay={0.18}>
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 self-start border-b border-[#0B0B0D] pb-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#0B0B0D] transition-colors duration-200 hover:border-[#DF6A34] hover:text-[#DF6A34] md:self-auto"
                >
                  <span>View All Projects</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </TextReveal>
            </div>
          </div>
          <ArchitecturalRule />

          {/* B. Curated, aspect-ratio-balanced editorial composition */}
          <div className="mt-10 space-y-12 md:mt-14 md:space-y-16 lg:space-y-20">
            {/* Lead prominent featured project */}
            {selectedComposition.lead && (
              <FeaturedProject
                project={selectedComposition.lead}
                label="Featured Commission"
                layout="stacked"
                priority
              />
            )}

            {/* Two complementary supporting projects (balanced equal height) */}
            {selectedComposition.complementaryPair.length > 0 && (
              <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-7">
                {selectedComposition.complementaryPair.map((project) => (
                  <div
                    key={project.slug}
                    style={{
                      flexGrow: Math.max(0.45, Math.min(2.6, getProjectAspectRatio(project))),
                      flexBasis: 0,
                    }}
                    className="min-w-0 w-full"
                  >
                    <EditorialProjectCard
                      project={project}
                      titleSize="default"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Secondary panoramic architectural pair (balanced equal height) */}
            {selectedComposition.secondaryPair.length > 0 && (
              <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-7">
                {selectedComposition.secondaryPair.map((project) => (
                  <div
                    key={project.slug}
                    style={{
                      flexGrow: Math.max(0.45, Math.min(2.6, getProjectAspectRatio(project))),
                      flexBasis: 0,
                    }}
                    className="min-w-0 w-full"
                  >
                    <EditorialProjectCard
                      project={project}
                      titleSize="default"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Additional row of residential bungalows */}
            {selectedComposition.supportingRow.length > 0 && (
              <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-7">
                {selectedComposition.supportingRow.map((project) => (
                  <div
                    key={project.slug}
                    style={{
                      flexGrow: Math.max(0.45, Math.min(2.6, getProjectAspectRatio(project))),
                      flexBasis: 0,
                    }}
                    className="min-w-0 w-full"
                  >
                    <EditorialProjectCard
                      project={project}
                      titleSize="default"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Closing pair: plotted development & apartment residence */}
            {selectedComposition.closingPair.length > 0 && (
              <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-7">
                {selectedComposition.closingPair.map((project) => (
                  <div
                    key={project.slug}
                    style={{
                      flexGrow: Math.max(0.45, Math.min(2.6, getProjectAspectRatio(project))),
                      flexBasis: 0,
                    }}
                    className="min-w-0 w-full"
                  >
                    <EditorialProjectCard
                      project={project}
                      titleSize="default"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* E. Restrained transition CTA to complete portfolio */}
          <div className="mt-12 flex justify-end border-t border-[#B9B5AF]/50 pt-7 md:mt-16">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#0B0B0D] transition-colors duration-200 hover:text-[#DF6A34]"
            >
              <span className="ds16-link-underline">
                Explore the Complete Portfolio →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 04 — DESIGN EXPERTISE */}
      <section className="ds16-section ds16-surface-expertise">
        <div className="ds16-container">
          <div className="max-w-2xl">
            <TextReveal as="p" variant="eyebrow" className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
              03 / Design Expertise
            </TextReveal>
            <TextReveal
              as="h2"
              variant="heading"
              clipReveal
              delay={0.08}
              className="font-display mt-3 text-[clamp(2.25rem,4.5vw,4rem)] font-bold uppercase leading-[0.98] text-[#0B0B0D]"
            >
              Capabilities Across Typologies
            </TextReveal>
            <TextReveal as="p" variant="body" delay={0.14} className="mt-4 text-base text-[#77736E]">
              Integrated architectural, interior, urban, and sanction services
              structured around site realities and client goals.
            </TextReveal>
          </div>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <StaggerItem key={service.slug} className="flex">
                  <Link
                    href={`/services#${service.slug}`}
                    className="ds16-corner-ticks group relative flex w-full flex-col justify-between overflow-hidden border border-[#B9B5AF]/65 bg-[#FFFFFF]/80 p-5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#DF6A34] hover:shadow-[0_18px_36px_-18px_rgba(11,11,13,0.28)]"
                  >
                    {/* Subtle decorative background image wash */}
                    <img
                      src={service.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.13] transition-[transform,opacity] duration-300 group-hover:scale-105 group-hover:opacity-[0.22]"
                    />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#FFFFFF]/95 via-[#F4F1EB]/88 to-[#DF6A34]/12"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center border border-[#DF6A34]/40 bg-[#DF6A34]/10 text-[#DF6A34] transition-colors duration-200 group-hover:border-[#DF6A34] group-hover:bg-[#DF6A34] group-hover:text-[#FFFFFF]">
                          <ServiceIcon slug={service.slug} className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs font-medium tracking-[0.12em] text-[#77736E]">
                          {service.number}
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#0B0B0D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#DF6A34]" />
                    </div>
                    <h3 className="font-display mt-4 text-3xl font-semibold uppercase text-[#0B0B0D] transition-colors duration-200 group-hover:text-[#DF6A34]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#242424]">
                      {service.summary}
                    </p>
                  </div>
                  <div className="ds16-media-mat relative z-10 mt-5 bg-[#FFFFFF]/90 p-1.5 transition-colors duration-200 group-hover:border-[#DF6A34]/60">
                    <UncroppedMedia
                      src={service.image}
                      alt={service.title}
                    />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 05 — DESIGN APPROACH (Dark Obsidian anchor band + GSAP elevation drawing + textured stage tiles) */}
      <section className="ds16-section ds16-surface-approach text-[#F4F1EB]">
        <ArchitecturalSequence className="ds16-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p
                data-ds16-seq
                className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]"
              >
                04 / Design Approach
              </p>
              <h2
                data-ds16-seq
                className="font-display mt-3 text-[clamp(2.25rem,4.5vw,4rem)] font-bold uppercase leading-[0.98] text-[#FFFFFF]"
              >
                From Concept to Completion
              </h2>
            </div>

            {/* Subtle architectural elevation drafting motif drawn sequentially */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 44"
              fill="none"
              className="hidden h-11 w-[220px] shrink-0 text-[#F4F1EB]/45 md:block"
            >
              <line data-ds16-draw pathLength={1} x1="0" y1="38" x2="220" y2="38" stroke="currentColor" strokeWidth="1" />
              <polyline data-ds16-draw pathLength={1} points="18,38 18,18 68,18 68,38" stroke="currentColor" strokeWidth="1" />
              <polyline data-ds16-draw pathLength={1} points="68,38 68,8 142,8 142,38" stroke="#DF6A34" strokeWidth="1.5" />
              <polyline data-ds16-draw pathLength={1} points="142,38 142,22 198,22 198,38" stroke="currentColor" strokeWidth="1" />
              <line data-ds16-draw pathLength={1} x1="68" y1="22" x2="142" y2="22" stroke="currentColor" strokeWidth="0.75" />
            </svg>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STUDIO_INFO.processStages.map((stage) => (
              <div
                key={stage.step}
                data-ds16-seq
                className="ds16-glass-panel-dark ds16-corner-ticks group relative overflow-hidden border-t-2 border-t-[#DF6A34] p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                {PROCESS_STAGE_IMAGES[stage.step] && (
                  <img
                    src={PROCESS_STAGE_IMAGES[stage.step]}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.14] grayscale transition-[transform,opacity,filter] duration-300 group-hover:scale-105 group-hover:opacity-[0.26] group-hover:grayscale-0"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/95 via-[#0B0B0D]/82 to-[#0B0B0D]/68"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#DF6A34]">
                      STAGE {stage.step}
                    </p>
                    <span className="inline-flex h-9 w-9 items-center justify-center border border-[#FFFFFF]/15 bg-[#FFFFFF]/5 text-[#F4F1EB] transition-colors duration-200 group-hover:border-[#DF6A34] group-hover:bg-[#DF6A34] group-hover:text-[#FFFFFF]">
                      <ProcessStageIcon step={stage.step} className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-semibold uppercase text-[#FFFFFF]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#E8E2D8]/88">
                    {stage.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ArchitecturalSequence>
      </section>

      {/* SECTION 06 — ONGOING PROJECTS */}
      <section className="ds16-section ds16-surface-ongoing">
        <div className="ds16-container">
          <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end">
            <div>
              <TextReveal as="p" variant="eyebrow" className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
                05 / Active Commissions
              </TextReveal>
              <TextReveal
                as="h2"
                variant="heading"
                clipReveal
                delay={0.08}
                className="font-display mt-3 text-[clamp(2.25rem,4.5vw,4rem)] font-bold uppercase leading-[0.98] text-[#0B0B0D]"
              >
                Ongoing Projects
              </TextReveal>
            </div>
            <TextReveal as="div" variant="cta" delay={0.14}>
              <Link
                href="/ongoing-projects"
                className="inline-flex items-center gap-2 self-start border border-[#0B0B0D] px-5 py-3 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#0B0B0D] hover:text-[#FFFFFF] md:self-auto"
              >
                All Ongoing Projects <ArrowUpRight className="h-4 w-4" />
              </Link>
            </TextReveal>
          </div>
          <ArchitecturalRule />

          <div className="mt-12">
            <ProjectGrid
              projects={ongoingProjects}
              enableEditorialHighlights={false}
              showAssetCount={false}
              showStatus
            />
          </div>
        </div>
      </section>

      {/* SECTION 07 — PRINCIPAL ARCHITECT */}
      <section className="ds16-section ds16-surface-principal">
        <div className="ds16-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <ImageReveal className="ds16-media-mat ds16-corner-ticks p-3">
              <UncroppedMedia
                src={STUDIO_INFO.assets.principalPortrait}
                alt={STUDIO_INFO.principalArchitect}
                dimensions={{ width: 584, height: 784 }}
              />
            </ImageReveal>
          </div>
          <div className="lg:col-span-7">
            <TextReveal as="p" variant="eyebrow" className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
              06 / Practice Leadership
            </TextReveal>
            <TextReveal
              as="h2"
              variant="heading"
              clipReveal
              delay={0.08}
              className="font-display mt-3 text-[clamp(2.25rem,4.5vw,4rem)] font-bold uppercase leading-[0.98] text-[#0B0B0D]"
            >
              {STUDIO_INFO.principalArchitect}
            </TextReveal>
            <TextReveal as="p" variant="meta" delay={0.14} className="font-mono mt-2 text-sm text-[#77736E]">
              {STUDIO_INFO.qualification} · Principal Architect
            </TextReveal>
            <TextReveal as="div" variant="body" delay={0.18} className="mt-6 space-y-4 text-base text-[#242424]">
              {STUDIO_INFO.principalBio.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </TextReveal>
            <TextReveal as="div" variant="cta" delay={0.24}>
              <Link
                href="/studio"
                className="mt-7 inline-flex items-center gap-2 border-b border-[#0B0B0D] pb-1 text-sm font-semibold text-[#0B0B0D] transition-colors hover:border-[#DF6A34] hover:text-[#DF6A34]"
              >
                Studio Profile &amp; Credentials <ArrowUpRight className="h-4 w-4" />
              </Link>
            </TextReveal>
          </div>
        </div>
      </section>

      {/* SECTION 08 — STUDIO & PROFESSIONAL CREDIBILITY (Bold Brand Burnt-Orange Band) */}
      <section className="ds16-surface-credibility relative overflow-hidden py-14 text-[#FFFFFF] md:py-20">
        <img
          src={STUDIO_INFO.assets.heroImages[0].src}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.09] mix-blend-multiply"
        />
        <div className="ds16-container relative z-10">
          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <StaggerItem className="border border-[#FFFFFF]/25 bg-[#0B0B0D]/18 p-6">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#FFFFFF]/85">
                  Verified Asset Archive
                </p>
                <span className="inline-flex h-9 w-9 items-center justify-center bg-[#0B0B0D]/25 text-[#FFFFFF]">
                  <FolderKanban className="h-4 w-4" />
                </span>
              </div>
              <p className="font-display mt-3 text-3xl font-bold text-[#FFFFFF] sm:text-4xl">
                {ASSET_INDEX_SUMMARY.ds16_project_folders} Categorized Folders
              </p>
              <p className="mt-2 text-sm text-[#FFFFFF]/85">
                Plus {ASSET_INDEX_SUMMARY.legacy_project_folders} preserved
                legacy project collections indexed directly from studio archives.
              </p>
            </StaggerItem>
            <StaggerItem className="border border-[#FFFFFF]/25 bg-[#0B0B0D]/18 p-6">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#FFFFFF]/85">
                  Practice Base
                </p>
                <span className="inline-flex h-9 w-9 items-center justify-center bg-[#0B0B0D]/25 text-[#FFFFFF]">
                  <MapPin className="h-4 w-4" />
                </span>
              </div>
              <p className="font-display mt-3 text-3xl font-bold text-[#FFFFFF] sm:text-4xl">
                Nagpur, Maharashtra
              </p>
              <p className="mt-2 text-sm text-[#FFFFFF]/85">
                {STUDIO_INFO.addressFull}
              </p>
            </StaggerItem>
            <StaggerItem className="border border-[#FFFFFF]/25 bg-[#0B0B0D]/18 p-6">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#FFFFFF]/85">
                  Multi-Disciplinary Practice
                </p>
                <span className="inline-flex h-9 w-9 items-center justify-center bg-[#0B0B0D]/25 text-[#FFFFFF]">
                  <Compass className="h-4 w-4" />
                </span>
              </div>
              <p className="font-display mt-3 text-3xl font-bold text-[#FFFFFF] sm:text-4xl">
                Engineering &amp; Design
              </p>
              <p className="mt-2 text-sm text-[#FFFFFF]/85">
                Led by {STUDIO_INFO.principalNameShort} (B.E., B. Arch.) across
                architecture, urban design, and interiors.
              </p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 09 — FINAL ENQUIRY SECTION */}
      <section className="ds16-section ds16-surface-enquiry">
        <div className="ds16-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TextReveal as="p" variant="eyebrow" className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
              07 / Start a Conversation
            </TextReveal>
            <TextReveal
              as="h2"
              variant="heading"
              clipReveal
              delay={0.08}
              className="font-display mt-3 text-[clamp(2.5rem,4.8vw,4rem)] font-bold uppercase leading-[0.96] text-[#0B0B0D]"
            >
              Let&apos;s Discuss Your Project.
            </TextReveal>
            <TextReveal as="p" variant="body" delay={0.14} className="mt-4 text-base text-[#242424]">
              Share your site location, project typology, and requirements to
              schedule an initial architectural consultation.
            </TextReveal>
            <TextReveal as="div" variant="body" delay={0.2} className="mt-8 space-y-3.5 border-t border-[#B9B5AF]/70 pt-6 text-sm">
              <p className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#DF6A34]/40 bg-[#DF6A34]/10 text-[#DF6A34]">
                  <Phone className="h-4 w-4" />
                </span>
                <span>
                  <span className="font-mono block text-[11px] uppercase text-[#77736E]">
                    Phone / WhatsApp
                  </span>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="font-semibold text-[#0B0B0D] hover:text-[#DF6A34]"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#DF6A34]/40 bg-[#DF6A34]/10 text-[#DF6A34]">
                  <Mail className="h-4 w-4" />
                </span>
                <span>
                  <span className="font-mono block text-[11px] uppercase text-[#77736E]">
                    Email
                  </span>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="break-all font-semibold text-[#0B0B0D] hover:text-[#DF6A34]"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-3 text-[#242424]">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#DF6A34]/40 bg-[#DF6A34]/10 text-[#DF6A34]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="pt-1">{STUDIO_INFO.addressFull}</span>
              </p>
            </TextReveal>
          </div>

          <SectionReveal delay={0.14} className="ds16-glass-panel ds16-corner-ticks p-6 sm:p-8 lg:col-span-7">
            <EnquiryForm compact />
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
