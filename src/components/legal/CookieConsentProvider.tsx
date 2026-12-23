"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import {
  clearOptionalConsentData,
  DEFAULT_OPTIONAL_PREFERENCES,
  readStoredConsent,
  saveStoredConsent,
  type ConsentPreferences,
} from "@/lib/consent";

interface CookieConsentContextValue {
  consent: ConsentPreferences | null;
  hasResponded: boolean;
  openPreferences: () => void;
  acceptAllOptional: () => void;
  rejectAllOptional: () => void;
  savePreferences: (
    prefs: Pick<ConsentPreferences, "functional" | "analytics" | "marketing">,
    source?: ConsentPreferences["source"]
  ) => void;
  withdrawOptionalConsent: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(
  null
);

export function useCookieConsent(): CookieConsentContextValue {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error(
      "useCookieConsent must be used within a CookieConsentProvider"
    );
  }
  return ctx;
}

export function CookieConsentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const [consent, setConsent] = useState<ConsentPreferences | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Draft toggles for modal — never preselected!
  const [functional, setFunctional] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = readStoredConsent();
    setConsent(stored);
    if (stored) {
      setFunctional(stored.functional);
      setAnalytics(stored.analytics);
      setMarketing(stored.marketing);
    }
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  const openPreferences = useCallback(() => {
    const current = readStoredConsent();
    setFunctional(current?.functional ?? false);
    setAnalytics(current?.analytics ?? false);
    setMarketing(current?.marketing ?? false);
    setModalOpen(true);
  }, []);

  const acceptAllOptional = useCallback(() => {
    const saved = saveStoredConsent(
      { functional: true, analytics: true, marketing: true },
      "banner"
    );
    setConsent(saved);
    setFunctional(true);
    setAnalytics(true);
    setMarketing(true);
    setModalOpen(false);
  }, []);

  const rejectAllOptional = useCallback(() => {
    const saved = saveStoredConsent(
      { ...DEFAULT_OPTIONAL_PREFERENCES },
      "banner"
    );
    setConsent(saved);
    setFunctional(false);
    setAnalytics(false);
    setMarketing(false);
    setModalOpen(false);
  }, []);

  const savePreferences = useCallback(
    (
      prefs: Pick<ConsentPreferences, "functional" | "analytics" | "marketing">,
      source: ConsentPreferences["source"] = "preferences_modal"
    ) => {
      const saved = saveStoredConsent(prefs, source);
      setConsent(saved);
      setFunctional(saved.functional);
      setAnalytics(saved.analytics);
      setMarketing(saved.marketing);
      setModalOpen(false);
    },
    []
  );

  const withdrawOptionalConsent = useCallback(() => {
    const saved = clearOptionalConsentData();
    setConsent(saved);
    setFunctional(false);
    setAnalytics(false);
    setMarketing(false);
    setModalOpen(false);
  }, []);

  const showBanner = mounted && consent === null && !modalOpen;

  return (
    <CookieConsentContext.Provider
      value={{
        consent,
        hasResponded: consent !== null,
        openPreferences,
        acceptAllOptional,
        rejectAllOptional,
        savePreferences,
        withdrawOptionalConsent,
      }}
    >
      {children}

      {/* Non-intrusive Cookie & Privacy Notice Banner */}
      {showBanner && (
        <div
          role="region"
          aria-label="Cookie and privacy consent notice"
          className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-[#DF6A34] bg-[#0B0B0D] text-[#F4F1EB] shadow-2xl print:hidden"
        >
          <div className="ds16-container flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between md:py-5">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#DF6A34]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Privacy &amp; Cookie Notice</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#E8E2D8] sm:text-[13px]">
                This website uses strictly necessary local storage only to
                remember your privacy preferences. Optional cookies (functional,
                analytics, marketing) are off by default and are never
                preselected. See our{" "}
                <Link
                  href="/cookie-policy"
                  className="text-[#FFFFFF] underline underline-offset-4 hover:text-[#DF6A34]"
                >
                  Cookie Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy-policy"
                  className="text-[#FFFFFF] underline underline-offset-4 hover:text-[#DF6A34]"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={openPreferences}
                className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#B9B5AF]/60 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#F4F1EB] transition-colors hover:border-[#DF6A34] hover:text-[#DF6A34]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Manage</span>
              </button>
              <button
                type="button"
                onClick={rejectAllOptional}
                className="min-h-[40px] border border-[#FFFFFF] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#0B0B0D]"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={acceptAllOptional}
                className="min-h-[40px] border border-[#DF6A34] bg-[#DF6A34] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0B0B0D]"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manage Cookie Preferences Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0D]/75 p-4 backdrop-blur-sm print:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ds16-consent-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="w-full max-w-xl border border-[#B9B5AF] bg-[#F4F1EB] text-[#0B0B0D] shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-[#B9B5AF]/70 px-4 py-4 sm:px-6 sm:py-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#DF6A34]">
                  Consent Controls
                </p>
                <h2
                  id="ds16-consent-modal-title"
                  className="font-display mt-1 text-2xl font-bold uppercase text-[#0B0B0D]"
                >
                  Manage Cookie Preferences
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close cookie preferences"
                onClick={() => setModalOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#B9B5AF] bg-[#FFFFFF] text-[#0B0B0D] hover:border-[#0B0B0D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[65vh] space-y-4 overflow-y-auto px-4 py-4 text-sm sm:px-6 sm:py-5">
              <p className="text-xs leading-relaxed text-[#242424]">
                You control optional categories below. None of the optional
                categories are preselected. Currently, Design Studio 16 does not
                run third-party advertising trackers or server-side analytics
                cookies; your choices also govern any future optional tools.
              </p>

              {/* Essential */}
              <div className="border border-[#B9B5AF] bg-[#FFFFFF] p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-[#0B0B0D]">
                      Strictly Necessary / Essential
                    </p>
                    <p className="mt-1 text-xs text-[#77736E]">
                      Required to store your cookie consent choice and maintain
                      basic site security. Always active.
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-[#DF6A34]">
                    Always On
                  </span>
                </div>
              </div>

              {/* Functional */}
              <label className="flex cursor-pointer items-start justify-between gap-4 border border-[#B9B5AF] bg-[#FFFFFF] p-4">
                <div>
                  <span className="block font-semibold text-[#0B0B0D]">
                    Functional Preferences
                  </span>
                  <span className="mt-1 block text-xs text-[#77736E]">
                    Remembers interface conveniences and optional third-party
                    embeds such as the interactive Google Map on the Contact
                    page.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={functional}
                  onChange={(e) => setFunctional(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#DF6A34]"
                />
              </label>

              {/* Analytics */}
              <label className="flex cursor-pointer items-start justify-between gap-4 border border-[#B9B5AF] bg-[#FFFFFF] p-4">
                <div>
                  <span className="block font-semibold text-[#0B0B0D]">
                    Analytics &amp; Performance
                  </span>
                  <span className="mt-1 block text-xs text-[#77736E]">
                    Helps measure aggregate page visits and navigation patterns
                    if an external analytics provider is enabled in the future.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#DF6A34]"
                />
              </label>

              {/* Marketing */}
              <label className="flex cursor-pointer items-start justify-between gap-4 border border-[#B9B5AF] bg-[#FFFFFF] p-4">
                <div>
                  <span className="block font-semibold text-[#0B0B0D]">
                    Marketing &amp; Advertising
                  </span>
                  <span className="mt-1 block text-xs text-[#77736E]">
                    Would apply only if advertising pixels or remarketing tools
                    are introduced in the future. Currently inactive.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#DF6A34]"
                />
              </label>

              {consent && (
                <p className="font-mono text-[11px] text-[#77736E]">
                  Active Record ID: {consent.consentId} · Last updated{" "}
                  {new Date(consent.updatedAt).toLocaleString("en-IN")}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#B9B5AF]/70 bg-[#FFFFFF] px-4 py-3.5 sm:px-6 sm:py-4">
              <button
                type="button"
                onClick={withdrawOptionalConsent}
                className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#77736E] underline underline-offset-4 hover:text-[#DF6A34]"
              >
                Withdraw All Optional
              </button>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    savePreferences(
                      { functional, analytics, marketing },
                      "preferences_modal"
                    )
                  }
                  className="bg-[#0B0B0D] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FFFFFF] transition-colors hover:bg-[#DF6A34]"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </CookieConsentContext.Provider>
  );
}
