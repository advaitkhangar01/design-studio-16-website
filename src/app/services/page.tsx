import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import { PROJECT_CATEGORIES } from "@/data/projects";
import { UncroppedMedia } from "@/components/UncroppedMedia";
import { ImageReveal, TextReveal } from "@/components/motion";
import { ServiceIcon } from "@/components/ArchitecturalMotifs";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Architectural planning, interior design, urban design, layout design, municipal sanction, and 3D visualization services by Design Studio 16.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="ds16-surface-page-hero py-14 md:py-20">
        <div className="ds16-container">
          <TextReveal as="p" variant="eyebrow" immediate delay={0.04} className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
            Capabilities
          </TextReveal>
          <TextReveal as="h1" variant="hero" immediate clipReveal delay={0.1} className="font-display mt-3 max-w-4xl text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] text-[#0B0B0D]">
            Architectural, Interior &amp; Urban Design Services
          </TextReveal>
          <TextReveal as="p" variant="body" immediate delay={0.2} className="mt-5 max-w-2xl text-base text-[#242424]">
            Structured architectural delivery from initial feasibility and
            planning through municipal sanctions, detailing, and site execution.
          </TextReveal>
        </div>
      </section>

      <div>
        {SERVICES.map((service, idx) => (
          <article
            key={service.slug}
            id={service.slug}
            className={`py-14 md:py-20 ${
              idx % 2 === 0
                ? "ds16-service-band-even"
                : "ds16-service-band-odd"
            }`}
          >
            <div className="ds16-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center border border-[#DF6A34]/40 bg-[#DF6A34]/10 text-[#DF6A34]">
                    <ServiceIcon slug={service.slug} className="h-5 w-5" />
                  </span>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#DF6A34]">
                    Service {service.number}
                  </p>
                </div>
                <h2 className="font-display mt-3 text-4xl font-bold uppercase text-[#0B0B0D] sm:text-5xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-base text-[#242424]">
                  {service.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#B9B5AF]/50 pt-5 sm:grid-cols-2">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-[#242424]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#DF6A34]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}#enquiry-form`}
                    className="inline-flex items-center gap-2 bg-[#0B0B0D] px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-[#FFFFFF] transition-colors hover:bg-[#DF6A34]"
                  >
                    Enquire About {service.title}
                  </Link>
                  {service.relatedCategoryIds[0] && (
                    <Link
                      href={`/projects?category=${service.relatedCategoryIds[0]}`}
                      className="inline-flex items-center gap-1.5 border border-[#B9B5AF] bg-[#FFFFFF]/70 px-4 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-[#0B0B0D] transition-colors hover:border-[#0B0B0D]"
                    >
                      View{" "}
                      {PROJECT_CATEGORIES[service.relatedCategoryIds[0]] ??
                        "Projects"}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7">
                <ImageReveal delay={0.1} className="ds16-media-mat ds16-corner-ticks p-2 sm:p-3">
                  <UncroppedMedia src={service.image} alt={service.title} />
                </ImageReveal>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="ds16-surface-cta-strip py-12 md:py-16">
        <div className="ds16-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
              Start a Commission
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold uppercase text-[#0B0B0D] sm:text-4xl">
              Need Architectural or Interior Guidance?
            </h2>
          </div>
          <Link
            href="/contact#enquiry-form"
            className="inline-flex items-center gap-2 bg-[#0B0B0D] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#DF6A34]"
          >
            Discuss Your Project <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
