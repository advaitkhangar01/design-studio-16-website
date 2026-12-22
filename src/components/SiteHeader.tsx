"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import { trackEvent } from "@/lib/analytics";
import { MOTION_CONFIG } from "@/lib/motion/config";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="ds16-header-surface sticky top-0 z-40">
      <div className="ds16-container flex min-h-[76px] items-center justify-between gap-6 py-3">
        <Link
          href="/"
          className="flex items-center gap-3.5 focus-visible:outline-[#DF6A34]"
          onClick={() => trackEvent("nav_click", "logo_home")}
        >
          <img
            src={STUDIO_INFO.assets.logoLight}
            alt="Design Studio 16 logo"
            width={282}
            height={277}
            loading="eager"
            decoding="async"
            className="h-12 w-auto object-contain"
          />
          <div className="hidden sm:block">
            <span className="font-display block text-lg font-bold tracking-[0.06em] text-[#0B0B0D] leading-none">
              {STUDIO_INFO.brandName}
            </span>
            <span className="font-mono mt-1 block text-[10px] tracking-[0.08em] text-[#77736E] leading-none">
              {STUDIO_INFO.principalArchitect}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {STUDIO_INFO.navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => trackEvent("nav_click", item.label, item.href)}
                className={`relative text-[14px] font-medium tracking-[0.02em] transition-colors duration-200 ${
                  active
                    ? "text-[#0B0B0D]"
                    : "text-[#77736E] hover:text-[#0B0B0D]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="ds16-active-nav"
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-[#DF6A34]"
                    transition={{
                      duration: MOTION_CONFIG.duration.fast,
                      ease: MOTION_CONFIG.ease.architectural,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact#enquiry-form"
            onClick={() => trackEvent("cta_primary_click", "header_discuss_project")}
            className="hidden sm:inline-flex items-center justify-center bg-[#0B0B0D] px-5 py-2.5 text-[13px] font-semibold tracking-[0.03em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#DF6A34]"
          >
            Discuss Your Project
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#B9B5AF] bg-[#FFFFFF] text-[#0B0B0D] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{
              duration: MOTION_CONFIG.duration.fast,
              ease: MOTION_CONFIG.ease.architectural,
            }}
            className="border-t border-[#B9B5AF]/50 bg-[#F4F1EB]/98 backdrop-blur-md lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="ds16-container flex flex-col py-5">
              {STUDIO_INFO.navLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => {
                      trackEvent("nav_click", `mobile_${item.label}`, item.href);
                      setMobileOpen(false);
                    }}
                    className={`border-b border-[#E8E2D8] py-3.5 text-base font-medium ${
                      active ? "text-[#DF6A34]" : "text-[#0B0B0D]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href="/contact#enquiry-form"
                  onClick={() => {
                    trackEvent("cta_primary_click", "mobile_discuss_project");
                    setMobileOpen(false);
                  }}
                  className="inline-flex items-center justify-center bg-[#0B0B0D] px-5 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#DF6A34]"
                >
                  Discuss Your Project
                </Link>
                <a
                  href={STUDIO_INFO.crmPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-[#B9B5AF] px-5 py-3 text-sm font-medium text-[#242424]"
                >
                  Client Portal
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      <ScrollProgressBar />
    </header>
  );
}
