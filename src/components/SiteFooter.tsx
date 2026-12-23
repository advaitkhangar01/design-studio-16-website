"use client";

import Link from "next/link";
import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import { SERVICES } from "@/data/services";
import { LEGAL_DOCUMENTS } from "@/data/legal";
import { useCookieConsent } from "@/components/legal/CookieConsentProvider";
import { trackEvent } from "@/lib/analytics";

export function SiteFooter() {
  const { openPreferences } = useCookieConsent();
  return (
    <footer className="ds16-footer-surface text-[#F4F1EB]">
      <div className="ds16-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 border-t border-[#FFFFFF]/12 pt-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-4">
              <img
                src={STUDIO_INFO.assets.logoDark}
                alt="Design Studio 16 logo"
                width={282}
                height={277}
                loading="lazy"
                decoding="async"
                className="h-14 w-auto object-contain"
              />
              <div>
                <p className="font-display text-xl font-bold tracking-[0.06em] text-[#FFFFFF]">
                  {STUDIO_INFO.brandName}
                </p>
                <p className="font-mono mt-1 text-[11px] tracking-[0.08em] text-[#B9B5AF]">
                  {STUDIO_INFO.descriptor}
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#B9B5AF]">
              Architecture, urban design, and interior design practice led by{" "}
              <span className="font-medium text-[#FFFFFF]">
                {STUDIO_INFO.principalArchitect}
              </span>
              .
            </p>
            <div className="mt-6">
              <a
                href={STUDIO_INFO.crmPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#DF6A34] bg-[#DF6A34] px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#FFFFFF] transition-colors duration-200 hover:bg-transparent hover:text-[#DF6A34]"
              >
                <span>CRM Client Portal</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#DF6A34]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {STUDIO_INFO.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#E8E2D8] transition-colors hover:text-[#DF6A34]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#DF6A34]">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-[#E8E2D8] transition-colors hover:text-[#DF6A34]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#DF6A34]">
              Contact
            </h2>
            <div className="mt-4 space-y-3 text-sm text-[#E8E2D8]">
              <p className="font-medium text-[#FFFFFF]">
                {STUDIO_INFO.principalNameShort} ({STUDIO_INFO.qualification})
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#DF6A34]" />
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="min-w-0 break-all underline decoration-[#B9B5AF]/50 underline-offset-4 hover:text-[#DF6A34]"
                >
                  {STUDIO_INFO.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#DF6A34]" />
                <a
                  href={STUDIO_INFO.phoneHref}
                  onClick={() => trackEvent("tel_click", "footer_phone")}
                  className="hover:text-[#DF6A34]"
                >
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-start gap-2.5 text-[#B9B5AF]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DF6A34]" />
                <span>
                  {STUDIO_INFO.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </p>
              <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs uppercase tracking-[0.08em]">
                <a
                  href={STUDIO_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("whatsapp_click", "footer_whatsapp")}
                  className="inline-flex items-center gap-1.5 text-[#FFFFFF] hover:text-[#DF6A34]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#DF6A34]" />
                  WhatsApp
                </a>
                <a
                  href={STUDIO_INFO.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FFFFFF] hover:text-[#DF6A34]"
                >
                  YouTube
                </a>
                <a
                  href={STUDIO_INFO.socials.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FFFFFF] hover:text-[#DF6A34]"
                >
                  Threads
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Legal & Compliance Navigation Band */}
        <div className="mt-14 border-t border-[#FFFFFF]/12 pt-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#DF6A34]">
              Legal &amp; Compliance
            </h2>
            <nav
              aria-label="Legal and compliance navigation"
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-[#E8E2D8]"
            >
              {LEGAL_DOCUMENTS.map((doc) => (
                <Link
                  key={doc.slug}
                  href={doc.href}
                  className="transition-colors hover:text-[#DF6A34]"
                >
                  {doc.title}
                </Link>
              ))}
              <button
                type="button"
                onClick={openPreferences}
                className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#B9B5AF] underline underline-offset-4 transition-colors hover:text-[#DF6A34]"
              >
                Cookie Preferences
              </button>
            </nav>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#FFFFFF]/12 pt-6 text-xs text-[#B9B5AF] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Design Studio 16. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.08em]">
            Nagpur, Maharashtra, India
          </p>
        </div>
      </div>
    </footer>
  );
}
