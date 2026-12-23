"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import { trackEvent } from "@/lib/analytics";
import { MOTION_CONFIG } from "@/lib/motion/config";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { HeaderWave } from "@/components/HeaderWave";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      firstMobileLinkRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="ds16-header-surface sticky top-0 z-40">
      <div className="relative">
        <HeaderWave />
        <div className="ds16-container relative z-20 flex min-h-[68px] items-center justify-between gap-3 pb-3 pt-2 sm:min-h-[76px] sm:gap-4 sm:pb-3.5 sm:pt-2.5 lg:gap-5">
        <Link
          href="/"
          className="group relative z-30 flex shrink-0 items-center gap-3 focus-visible:outline-[#DF6A34] sm:gap-3.5"
          onClick={() => trackEvent("nav_click", "logo_home")}
        >
          {/* Fixed-height slot keeps header height unchanged while letting the logo sit larger above the wave */}
          <span className="relative flex h-10 w-[53px] shrink-0 items-center sm:h-11 sm:w-[61px] lg:h-12 lg:w-[66px]">
            <img
              src={STUDIO_INFO.assets.logoLight}
              alt="Design Studio 16 logo"
              width={282}
              height={277}
              loading="eager"
              decoding="async"
              className="relative -my-2 h-[52px] w-auto max-w-none bg-[#FFFFFF] object-contain shadow-[0_2px_10px_rgba(11,11,13,0.12)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 sm:-my-2.5 sm:h-[60px] lg:h-[64px]"
            />
          </span>
          <div className="hidden sm:block">
            <span className="font-display block whitespace-nowrap text-[18px] font-bold uppercase leading-none tracking-[0.11em] text-[#0B0B0D] lg:text-[21px]">
              DESIGN STUDIO{" "}
              <span className="text-[#DF6A34]">16</span>
            </span>
            <span className="font-mono mt-1.5 hidden whitespace-nowrap text-[9.5px] font-normal uppercase leading-none tracking-[0.15em] text-[#6F6A64] xl:block">
              {STUDIO_INFO.principalArchitect}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-3.5 lg:flex xl:gap-5 2xl:gap-7">
          {STUDIO_INFO.navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => trackEvent("nav_click", item.label, item.href)}
                className={`relative whitespace-nowrap text-[10.5px] font-semibold uppercase tracking-[0.11em] transition-colors duration-300 xl:text-[11px] xl:tracking-[0.13em] ${
                  active
                    ? "text-[#0B0B0D]"
                    : "text-[#68635D] hover:text-[#0B0B0D]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="ds16-active-nav"
                    aria-hidden="true"
                    className="absolute -bottom-2 left-0 right-0 h-[1.5px] bg-[#DF6A34]"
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

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <Link
            href="/contact#enquiry-form"
            onClick={() => trackEvent("cta_primary_click", "header_discuss_project")}
            className="hidden min-h-[38px] items-center justify-center whitespace-nowrap border border-[#0B0B0D] bg-[#0B0B0D] px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.13em] text-[#FFFFFF] transition-colors duration-300 hover:border-[#DF6A34] hover:bg-[#DF6A34] sm:inline-flex xl:min-h-[40px] xl:px-5 xl:text-[11px]"
          >
            Discuss Your Project
          </Link>

          <button
            ref={toggleBtnRef}
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#B9B5AF]/80 bg-[#FFFFFF]/90 text-[#0B0B0D] transition-colors duration-200 hover:border-[#DF6A34] hover:text-[#DF6A34] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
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
            className="relative z-20 max-h-[calc(100svh-68px)] overflow-y-auto border-t border-[#DF6A34]/25 bg-[#F4F1EB]/98 backdrop-blur-md lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="ds16-container flex flex-col py-4 sm:py-5">
              {STUDIO_INFO.navLinks.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    ref={idx === 0 ? firstMobileLinkRef : undefined}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => {
                      trackEvent("nav_click", `mobile_${item.label}`, item.href);
                      setMobileOpen(false);
                    }}
                    className={`flex min-h-[46px] items-center gap-3.5 border-b border-[#E8E2D8] py-3 text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 ${
                      active ? "text-[#DF6A34]" : "text-[#0B0B0D] hover:text-[#DF6A34]"
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] tracking-[0.08em] ${
                        active ? "text-[#DF6A34]" : "text-[#B9B5AF]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact#enquiry-form"
                  onClick={() => {
                    trackEvent("cta_primary_click", "mobile_discuss_project");
                    setMobileOpen(false);
                  }}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center border border-[#0B0B0D] bg-[#0B0B0D] px-5 py-3 text-[11.5px] font-semibold uppercase tracking-[0.13em] text-[#FFFFFF] transition-colors duration-300 hover:border-[#DF6A34] hover:bg-[#DF6A34]"
                >
                  Discuss Your Project
                </Link>
                <a
                  href={STUDIO_INFO.crmPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center border border-[#B9B5AF] px-5 py-3 text-[11.5px] font-medium uppercase tracking-[0.13em] text-[#242424] transition-colors duration-300 hover:border-[#0B0B0D]"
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
