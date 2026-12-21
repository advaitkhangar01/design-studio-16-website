import type { Metadata } from "next";
import { STUDIO_INFO } from "@/data/studio";
import { EnquiryForm } from "@/components/EnquiryForm";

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
      <section className="border-b border-[#B9B5AF] bg-[#F4F1EB] py-14 md:py-24">
        <div className="ds16-container">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DF6A34]">
            Project Enquiries
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] text-[#0B0B0D]">
            Let&apos;s Discuss Your Project
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#242424]">
            Reach out to schedule a consultation with{" "}
            <span className="font-semibold text-[#0B0B0D]">
              {STUDIO_INFO.principalArchitect}
            </span>
            .
          </p>
        </div>
      </section>

      <section id="enquiry-form" className="ds16-section border-b border-[#B9B5AF] bg-[#FFFFFF]">
        <div className="ds16-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div className="border border-[#B9B5AF] bg-[#F4F1EB] p-6">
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
                <div>
                  <p className="font-mono text-xs uppercase text-[#77736E]">
                    Phone
                  </p>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="mt-1 inline-block font-semibold text-[#0B0B0D] hover:text-[#DF6A34]"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase text-[#77736E]">
                    Email
                  </p>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="mt-1 inline-block font-semibold text-[#0B0B0D] underline underline-offset-4 hover:text-[#DF6A34]"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase text-[#77736E]">
                    Office Address
                  </p>
                  <p className="mt-1 text-[#242424]">
                    {STUDIO_INFO.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#B9B5AF] pt-5">
                <a
                  href={STUDIO_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-[#DF6A34] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#FFFFFF] hover:bg-[#0B0B0D]"
                >
                  WhatsApp Chat
                </a>
                <a
                  href={STUDIO_INFO.crmPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-[#0B0B0D] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-[#FFFFFF]"
                >
                  CRM Client Portal
                </a>
              </div>
            </div>
          </div>

          <div className="border border-[#B9B5AF] bg-[#F4F1EB] p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-display mb-6 text-3xl font-bold uppercase text-[#0B0B0D]">
              Project Enquiry Form
            </h2>
            <EnquiryForm defaultProjectType={defaultProjectType} />
          </div>
        </div>
      </section>

      <section className="bg-[#F4F1EB] py-14">
        <div className="ds16-container">
          <p className="font-mono mb-4 text-xs uppercase tracking-[0.12em] text-[#77736E]">
            Studio Location — Khamla, Nagpur
          </p>
          <div className="border border-[#B9B5AF] bg-[#FFFFFF] p-2">
            <iframe
              title="Design Studio 16 Office Location Map"
              src={STUDIO_INFO.mapEmbedUrl}
              className="h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
