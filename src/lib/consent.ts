export const DS16_CONSENT_STORAGE_KEY = "ds16_cookie_consent";
export const DS16_CONSENT_VERSION = "2026-12-22";

export interface ConsentPreferences {
  version: string;
  consentId: string;
  updatedAt: string;
  essential: true;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  source: "banner" | "preferences_modal" | "cookie_policy_page" | "withdrawal";
}

export const DEFAULT_OPTIONAL_PREFERENCES = {
  functional: false,
  analytics: false,
  marketing: false,
} as const;

export function generateConsentId(): string {
  const random =
    typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function"
      ? Array.from(crypto.getRandomValues(new Uint8Array(4)))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("")
          .toUpperCase()
      : Math.random().toString(16).slice(2, 10).toUpperCase();
  return `DS16-C-${random}`;
}

export function readStoredConsent(): ConsentPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DS16_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (parsed.version !== DS16_CONSENT_VERSION) return null;
    if (typeof parsed.updatedAt !== "string" || typeof parsed.consentId !== "string") {
      return null;
    }
    return {
      version: DS16_CONSENT_VERSION,
      consentId: parsed.consentId,
      updatedAt: parsed.updatedAt,
      essential: true,
      functional: Boolean(parsed.functional),
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      source: parsed.source ?? "banner",
    };
  } catch {
    return null;
  }
}

export function saveStoredConsent(
  prefs: Pick<ConsentPreferences, "functional" | "analytics" | "marketing">,
  source: ConsentPreferences["source"]
): ConsentPreferences {
  const existing = readStoredConsent();
  const record: ConsentPreferences = {
    version: DS16_CONSENT_VERSION,
    consentId: existing?.consentId ?? generateConsentId(),
    updatedAt: new Date().toISOString(),
    essential: true,
    functional: Boolean(prefs.functional),
    analytics: Boolean(prefs.analytics),
    marketing: Boolean(prefs.marketing),
    source,
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(DS16_CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Storage may be blocked in strict privacy modes; fail gracefully.
    }
    window.dispatchEvent(new CustomEvent("ds16:consent-updated", { detail: record }));
  }
  return record;
}

export function clearOptionalConsentData(): ConsentPreferences {
  return saveStoredConsent(
    {
      functional: false,
      analytics: false,
      marketing: false,
    },
    "withdrawal"
  );
}
