export type ConversionEventName =
  | "cta_primary_click"
  | "cta_secondary_click"
  | "project_visit"
  | "project_filter"
  | "service_engagement"
  | "enquiry_start"
  | "enquiry_submit"
  | "tel_click"
  | "whatsapp_click"
  | "nav_click"
  | "scroll_depth";

export interface ConversionEventPayload {
  event: ConversionEventName;
  label?: string;
  path?: string;
  timestamp: string;
}

export function trackEvent(
  event: ConversionEventName,
  label?: string,
  path?: string
): void {
  if (typeof window === "undefined") return;
  const payload: ConversionEventPayload = {
    event,
    label,
    path: path ?? window.location.pathname,
    timestamp: new Date().toISOString(),
  };
  window.dispatchEvent(new CustomEvent("ds16:track", { detail: payload }));
}
