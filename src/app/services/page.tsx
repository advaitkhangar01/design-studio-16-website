import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { PROJECT_CATEGORIES } from "@/data/projects";
import { UncroppedMedia } from "@/components/UncroppedMedia";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Architectural planning, interior design, urban design, layout design, municipal sanction, and 3D visualization services by Design Studio 16.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-[#B9B5AF] bg-[#F4F1EB] py-14 md:py-24">
        <div className="ds16-container">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
            Capabilities
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] text-[#0B0B0D]">
            Architectural, Interior &amp; Urban Design Services
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[#242424]">
            Structured architectural delivery from initial feasibility and
            planning through municipal sanctions, detailing, and site execution.
          </p>
        </div>
      </section>

      <section className="bg-[#FFFFFF]">
        <div className="ds16-container divide-y divide-[#B9B5AF]">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="grid grid-cols-1 gap-10 py-14 md:py-20 lg:grid-cols-12 lg:items-start"
            >
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#DF6A34]">
                  Service {service.number}
                </p>
                <h2 className="font-display mt-2 text-4xl font-bold uppercase text-[#0B0B0D] sm:text-5xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-base text-[#242424]">
                  {service.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2 border-t border-[#E8E2D8] pt-5 sm:grid-cols-2">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="font-mono text-xs uppercase tracking-[0.06em] text-[#242424]"
                    >
                      — {cap}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}#enquiry-form`}
                    className="inline-flex items-center gap-2 bg-[#0B0B0D] px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-[#FFFFFF] hover:bg-[#DF6A34]"
                  >
                    Enquire About {service.title}
                  </Link>
                  {service.relatedCategoryIds[0] && (
                    <Link
                      href={`/projects?category=${service.relatedCategoryIds[0]}`}
                      className="inline-flex items-center gap-1.5 border border-[#B9B5AF] px-4 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-[#0B0B0D] hover:border-[#0B0B0D]"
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
                <div className="border border-[#B9B5AF] bg-[#F4F1EB] p-2 sm:p-3">
                  <UncroppedMedia src={service.image} alt={service.title} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
