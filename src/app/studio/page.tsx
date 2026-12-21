import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import { UncroppedMedia } from "@/components/UncroppedMedia";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "About Design Studio 16 — architecture, urban design, and interior design practice led by Architect Abhijit Madhao Gaulkar in Nagpur.",
};

export default function StudioPage() {
  const studioImage = STUDIO_INFO.assets.heroImages[2];

  return (
    <>
      <section className="border-b border-[#B9B5AF] bg-[#F4F1EB] py-14 md:py-24">
        <div className="ds16-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
              Studio Profile
            </p>
            <h1 className="font-display mt-3 text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] text-[#0B0B0D]">
              Architecture Shaped by Engineering &amp; Spatial Clarity
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#242424]">
              {STUDIO_INFO.brandName} is an architectural, urban design, and
              interior design practice based in Nagpur, Maharashtra, led by{" "}
              <span className="font-semibold text-[#0B0B0D]">
                {STUDIO_INFO.principalArchitect}
              </span>
              .
            </p>
          </div>
        </div>

        <div className="ds16-container mt-10">
          <div className="border border-[#B9B5AF] bg-[#FFFFFF] p-2 sm:p-3">
            <UncroppedMedia
              src={studioImage.src}
              alt={studioImage.alt}
              dimensions={{ width: studioImage.width, height: studioImage.height }}
              priority
            />
          </div>
        </div>
      </section>

      <section className="ds16-section border-b border-[#B9B5AF] bg-[#FFFFFF]">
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

      <section className="ds16-section border-b border-[#B9B5AF] bg-[#F4F1EB]">
        <div className="ds16-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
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

      <section className="ds16-section border-b border-[#B9B5AF] bg-[#FFFFFF]">
        <div className="ds16-container">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
            Working Process
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold uppercase text-[#0B0B0D] sm:text-5xl">
            How We Work
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STUDIO_INFO.processStages.map((stage) => (
              <div
                key={stage.step}
                className="border border-[#B9B5AF] bg-[#F4F1EB] p-6"
              >
                <p className="font-mono text-xs font-medium text-[#DF6A34]">
                  {stage.step}
                </p>
                <h3 className="font-display mt-3 text-2xl font-semibold uppercase text-[#0B0B0D]">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm text-[#242424]">{stage.summary}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 bg-[#0B0B0D] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#DF6A34]"
            >
              Explore Portfolio <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 border border-[#0B0B0D] px-6 py-3.5 text-sm font-semibold text-[#0B0B0D] hover:bg-[#E8E2D8]"
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
