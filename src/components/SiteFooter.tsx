"use client";

import Link from "next/link";
import { STUDIO_INFO } from "@/data/studio";
import { SERVICES } from "@/data/services";
import { trackEvent } from "@/lib/analytics";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#B9B5AF] bg-[#FFFFFF] text-[#0B0B0D]">
      <div className="ds16-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-4">
              <img
                src={STUDIO_INFO.assets.logoLight}
                alt="Design Studio 16 logo"
                width={282}
                height={277}
                className="h-14 w-auto object-contain"
              />
              <div>
                <p className="font-display text-xl font-bold tracking-[0.06em] text-[#0B0B0D]">
                  {STUDIO_INFO.brandName}
                </p>
                <p className="font-mono mt-1 text-[11px] tracking-[0.08em] text-[#77736E]">
                  {STUDIO_INFO.descriptor}
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#77736E]">
              Architecture, urban design, and interior design practice led by{" "}
              <span className="font-medium text-[#242424]">
                {STUDIO_INFO.principalArchitect}
              </span>
              .
            </p>
            <div className="mt-6">
              <a
                href={STUDIO_INFO.crmPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center border border-[#0B0B0D] px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#0B0B0D] transition-colors duration-200 hover:border-[#DF6A34] hover:bg-[#DF6A34] hover:text-[#FFFFFF]"
              >
                CRM Client Portal
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#77736E]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {STUDIO_INFO.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#242424] transition-colors hover:text-[#DF6A34]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#77736E]">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-[#242424] transition-colors hover:text-[#DF6A34]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#77736E]">
              Contact
            </h2>
            <div className="mt-4 space-y-3 text-sm text-[#242424]">
              <p className="font-medium">
                {STUDIO_INFO.principalNameShort} ({STUDIO_INFO.qualification})
              </p>
              <p>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="underline decoration-[#B9B5AF] underline-offset-4 hover:text-[#DF6A34]"
                >
                  {STUDIO_INFO.email}
                </a>
              </p>
              <p>
                <a
                  href={STUDIO_INFO.phoneHref}
                  onClick={() => trackEvent("tel_click", "footer_phone")}
                  className="hover:text-[#DF6A34]"
                >
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </p>
              <p className="text-[#77736E]">
                {STUDIO_INFO.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs uppercase tracking-[0.08em]">
                <a
                  href={STUDIO_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("whatsapp_click", "footer_whatsapp")}
                  className="text-[#0B0B0D] hover:text-[#DF6A34]"
                >
                  WhatsApp
                </a>
                <a
                  href={STUDIO_INFO.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0B0B0D] hover:text-[#DF6A34]"
                >
                  YouTube
                </a>
                <a
                  href={STUDIO_INFO.socials.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0B0B0D] hover:text-[#DF6A34]"
                >
                  Threads
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#E8E2D8] pt-6 text-xs text-[#77736E] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Design Studio 16. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.08em]">
            Nagpur, Maharashtra, India
          </p>
        </div>
      </div>
    </footer>
  );
}
