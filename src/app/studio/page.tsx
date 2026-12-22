import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import { UncroppedMedia } from "@/components/UncroppedMedia";
import {
  ArchitecturalSequence,
  ImageReveal,
  TextReveal,
} from "@/components/motion";
import {
  PROCESS_STAGE_IMAGES,
  ProcessStageIcon,
} from "@/components/ArchitecturalMotifs";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "About Design Studio 16 — architecture, urban design, and interior design practice led by Architect Abhijit Madhao Gaulkar in Nagpur.",
};

export default function StudioPage() {
  const studioImage = STUDIO_INFO.assets.heroImages[2];

  return (
    <>
      <section className="ds16-surface-page-hero py-14 md:py-20">
        <div className="ds16-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <TextReveal as="p" variant="eyebrow" immediate delay={0.04} className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
              Studio Profile
            </TextReveal>
            <TextReveal as="h1" variant="hero" immediate clipReveal delay={0.1} className="font-display mt-3 text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] text-[#0B0B0D]">
              Architecture Shaped by Engineering &amp; Spatial Clarity
            </TextReveal>
          </div>
          <div className="lg:col-span-5">
            <TextReveal as="p" variant="body" immediate delay={0.2} className="text-base text-[#242424]">
              {STUDIO_INFO.brandName} is an architectural, urban design, and
              interior design practice based in Nagpur, Maharashtra, led by{" "}
              <span className="font-semibold text-[#0B0B0D]">
                {STUDIO_INFO.principalArchitect}
              </span>
              .
            </TextReveal>
          </div>
        </div>

        <div className="ds16-container mt-10">
          <ImageReveal immediate delay={0.24} className="ds16-media-mat p-2 sm:p-3">
            <UncroppedMedia
              src={studioImage.src}
              alt={studioImage.alt}
              dimensions={{ width: studioImage.width, height: studioImage.height }}
              priority
            />
          </ImageReveal>
        </div>
      </section>

      <section className="ds16-section ds16-surface-intro">
        <div className="ds16-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#77736E]">
              Philosophy
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold uppercase text-[#0B0B0D] sm:text-5xl">
              {STUDIO_INFO.philosophy.heading}
            </h2>
          </div>
          <div className="space-y-5 text-base text-[#242424] lg:col-span-7">
            {STUDIO_INFO.philosophy.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="ds16-section ds16-surface-principal">
        <div className="ds16-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="ds16-media-mat p-3">
              <UncroppedMedia
                src={STUDIO_INFO.assets.principalPortrait}
                alt={STUDIO_INFO.principalArchitect}
                dimensions={{ width: 584, height: 784 }}
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
              Principal Architect
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold uppercase text-[#0B0B0D] sm:text-5xl">
              {STUDIO_INFO.principalArchitect}
            </h2>
            <p className="font-mono mt-2 text-sm text-[#77736E]">
              {STUDIO_INFO.qualification}
            </p>
            <div className="mt-6 space-y-4 text-base text-[#242424]">
              {STUDIO_INFO.principalBio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="ds16-section ds16-surface-approach text-[#F4F1EB]">
        <ArchitecturalSequence className="ds16-container">
          <p data-ds16-seq className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
            Working Process
          </p>
          <h2 data-ds16-seq className="font-display mt-3 text-4xl font-bold uppercase text-[#FFFFFF] sm:text-5xl">
            How We Work
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STUDIO_INFO.processStages.map((stage) => (
              <div
                key={stage.step}
                data-ds16-seq
                className="ds16-glass-panel-dark ds16-corner-ticks group relative overflow-hidden border-t-2 border-t-[#DF6A34] p-6"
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
                    <p className="font-mono text-xs font-medium text-[#DF6A34]">
                      STAGE {stage.step}
                    </p>
                    <span className="inline-flex h-9 w-9 items-center justify-center border border-[#FFFFFF]/15 bg-[#FFFFFF]/5 text-[#F4F1EB] transition-colors duration-200 group-hover:border-[#DF6A34] group-hover:bg-[#DF6A34]">
                      <ProcessStageIcon step={stage.step} className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-semibold uppercase text-[#FFFFFF]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#E8E2D8]/88">{stage.summary}</p>
                </div>
              </div>
            ))}
          </div>

          <div data-ds16-seq className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 bg-[#DF6A34] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#0B0B0D]"
            >
              Explore Portfolio <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 border border-[#FFFFFF]/50 px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0B0B0D]"
            >
              Discuss Your Project
            </Link>
          </div>
        </ArchitecturalSequence>
      </section>
    </>
  );
}
