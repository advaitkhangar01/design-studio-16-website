"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, RotateCcw, ShieldCheck } from "lucide-react";
import { useCookieConsent } from "./CookieConsentProvider";

export function CookiePreferencesPanel() {
  const { consent, savePreferences, withdrawOptionalConsent } =
    useCookieConsent();

  const [functional, setFunctional] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (consent) {
      setFunctional(consent.functional);
      setAnalytics(consent.analytics);
      setMarketing(consent.marketing);
    }
  }, [consent]);

  const handleSave = () => {
    savePreferences(
      { functional, analytics, marketing },
      "cookie_policy_page"
    );
    setStatusMessage("Your cookie preferences have been saved locally.");
  };

  const handleWithdraw = () => {
    withdrawOptionalConsent();
    setFunctional(false);
    setAnalytics(false);
    setMarketing(false);
    setStatusMessage(
      "Optional consent has been withdrawn. Only strictly necessary storage remains active."
    );
  };

  return (
    <div className="ds16-glass-panel ds16-corner-ticks my-6 p-6 print:hidden">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#B9B5AF]/60 pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#DF6A34]">
            Interactive Consent Centre
          </p>
          <h3 className="font-display mt-1 text-2xl font-bold uppercase text-[#0B0B0D]">
            Your Active Cookie Preferences
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#77736E]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#DF6A34]" />
          {consent ? `ID: ${consent.consentId}` : "Not yet recorded"}
        </span>
      </div>

      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between gap-4 border border-[#B9B5AF]/80 bg-[#FFFFFF] p-4">
          <div>
            <p className="text-sm font-semibold text-[#0B0B0D]">
              Strictly Necessary / Essential
            </p>
            <p className="mt-0.5 text-xs text-[#77736E]">
              Records your consent preferences and supports basic site
              operation.
            </p>
          </div>
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.08em] text-[#DF6A34]">
            Always Active
          </span>
        </div>

        <label className="flex cursor-pointer items-start justify-between gap-4 border border-[#B9B5AF]/80 bg-[#FFFFFF] p-4">
          <div>
            <span className="block text-sm font-semibold text-[#0B0B0D]">
              Functional Preferences
            </span>
            <span className="mt-0.5 block text-xs text-[#77736E]">
              Non-essential interface preferences and third-party embedded maps.
            </span>
          </div>
          <input
            type="checkbox"
            checked={functional}
            onChange={(e) => setFunctional(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[#DF6A34]"
          />
        </label>

        <label className="flex cursor-pointer items-start justify-between gap-4 border border-[#B9B5AF]/80 bg-[#FFFFFF] p-4">
          <div>
            <span className="block text-sm font-semibold text-[#0B0B0D]">
              Analytics &amp; Performance
            </span>
            <span className="mt-0.5 block text-xs text-[#77736E]">
              Off by default. Governs optional aggregate traffic measurement if
              introduced in the future.
            </span>
          </div>
          <input
            type="checkbox"
            checked={analytics}
            onChange={(e) => setAnalytics(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[#DF6A34]"
          />
        </label>

        <label className="flex cursor-pointer items-start justify-between gap-4 border border-[#B9B5AF]/80 bg-[#FFFFFF] p-4">
          <div>
            <span className="block text-sm font-semibold text-[#0B0B0D]">
              Marketing &amp; Advertising
            </span>
            <span className="mt-0.5 block text-xs text-[#77736E]">
              Off by default. No marketing pixels are active on this site.
            </span>
          </div>
          <input
            type="checkbox"
            checked={marketing}
            onChange={(e) => setMarketing(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[#DF6A34]"
          />
        </label>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="mt-4 flex items-center gap-2 border border-[#0B0B0D] bg-[#FFFFFF] px-4 py-3 text-xs text-[#0B0B0D]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#DF6A34]" />
          <span>{statusMessage}</span>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleSave}
          className="bg-[#0B0B0D] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#FFFFFF] transition-colors hover:bg-[#DF6A34]"
        >
          Save Preferences
        </button>

        <button
          type="button"
          onClick={handleWithdraw}
          className="inline-flex items-center gap-1.5 border border-[#B9B5AF] bg-[#FFFFFF] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.06em] text-[#242424] transition-colors hover:border-[#DF6A34] hover:text-[#DF6A34]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Withdraw Optional Consent</span>
        </button>
      </div>

      {consent && (
        <p className="mt-3 font-mono text-[11px] text-[#77736E]">
          Last recorded: {new Date(consent.updatedAt).toLocaleString("en-IN")} ·
          Source: {consent.source.replaceAll("_", " ")} · Policy v
          {consent.version}
        </p>
      )}
    </div>
  );
}
