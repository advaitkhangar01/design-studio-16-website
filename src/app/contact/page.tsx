import type { Metadata } from "next";
import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SectionReveal, TextReveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Design Studio 16 in Nagpur, Maharashtra to discuss architectural, interior, urban design, or layout projects.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const defaultProjectType = params.service ?? "";

  return (
    <>
      <section className="ds16-surface-page-hero py-14 md:py-20">
        <div className="ds16-container">
          <TextReveal as="p" variant="eyebrow" immediate delay={0.04} className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
            Project Enquiries
          </TextReveal>
          <TextReveal as="h1" variant="hero" immediate clipReveal delay={0.1} className="font-display mt-3 text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] text-[#0B0B0D]">
            Let&apos;s Discuss Your Project
          </TextReveal>
          <TextReveal as="p" variant="body" immediate delay={0.18} className="mt-4 max-w-2xl text-base text-[#242424]">
            Reach out to schedule a consultation with{" "}
            <span className="font-semibold text-[#0B0B0D]">
              {STUDIO_INFO.principalArchitect}
            </span>
            .
          </TextReveal>
        </div>
      </section>

      <section id="enquiry-form" className="ds16-section ds16-surface-white-band">
        <div className="ds16-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div className="ds16-glass-panel ds16-corner-ticks p-6 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#77736E]">
                Principal Architect
              </p>
              <p className="font-display mt-2 text-2xl font-bold uppercase text-[#0B0B0D]">
                {STUDIO_INFO.principalArchitect}
              </p>
              <p className="font-mono mt-1 text-xs text-[#77736E]">
                {STUDIO_INFO.qualification} · {STUDIO_INFO.brandName}
              </p>

              <div className="mt-6 space-y-4 border-t border-[#B9B5AF] pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#DF6A34]/40 bg-[#DF6A34]/10 text-[#DF6A34]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase text-[#77736E]">
                      Phone
                    </p>
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="mt-0.5 inline-block font-semibold text-[#0B0B0D] hover:text-[#DF6A34]"
                    >
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#DF6A34]/40 bg-[#DF6A34]/10 text-[#DF6A34]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase text-[#77736E]">
                      Email
                    </p>
                    <a
                      href={`mailto:${STUDIO_INFO.email}`}
                      className="mt-0.5 inline-block break-all font-semibold text-[#0B0B0D] underline underline-offset-4 hover:text-[#DF6A34]"
                    >
                      {STUDIO_INFO.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#DF6A34]/40 bg-[#DF6A34]/10 text-[#DF6A34]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase text-[#77736E]">
                      Office Address
                    </p>
                    <p className="mt-0.5 text-[#242424]">
                      {STUDIO_INFO.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-[#B9B5AF] pt-5 sm:flex-row sm:flex-wrap">
                <a
                  href={STUDIO_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#DF6A34] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#FFFFFF] hover:bg-[#0B0B0D]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp Chat
                </a>
                <a
                  href={STUDIO_INFO.crmPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#0B0B0D] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-[#FFFFFF]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  CRM Client Portal
                </a>
              </div>
            </div>
          </div>

          <SectionReveal delay={0.12} className="ds16-glass-panel ds16-corner-ticks p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-display mb-6 text-3xl font-bold uppercase text-[#0B0B0D]">
              Project Enquiry Form
            </h2>
            <EnquiryForm defaultProjectType={defaultProjectType} />
          </SectionReveal>
        </div>
      </section>

      <section className="ds16-surface-enquiry py-14 md:py-16">
        <div className="ds16-container">
          <p className="font-mono mb-4 text-xs uppercase tracking-[0.12em] text-[#77736E]">
            Studio Location — Khamla, Nagpur
          </p>
          <div className="ds16-media-mat p-2">
            <iframe
              title="Design Studio 16 office location on Google Maps"
              src={STUDIO_INFO.mapEmbedUrl}
              className="block h-[280px] w-full border-0 sm:h-[360px] lg:h-[400px]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </section>
    </>
  );
}
