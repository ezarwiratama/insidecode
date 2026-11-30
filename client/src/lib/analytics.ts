export type AnalyticsEvent =
  | "whatsapp_click"
  | "form_submit"
  | "package_select";

type AnalyticsWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  gtag?: (...args: unknown[]) => void;
};

/**
 * Fire-and-forget event tracking. Works with GTM (dataLayer) or gtag.js when
 * present, and stays a no-op otherwise. No provider is bundled here.
 */
export function trackEvent(
  event: AnalyticsEvent,
  params: Record<string, unknown> = {},
): void {
  if (typeof window === "undefined") return;

  const w = window as AnalyticsWindow;
  w.dataLayer?.push({ event, ...params });
  w.gtag?.("event", event, params);

  if (process.env.NODE_ENV === "development") {
    // eslint-disable-next-line no-console
    console.debug("[analytics]", event, params);
  }
}
