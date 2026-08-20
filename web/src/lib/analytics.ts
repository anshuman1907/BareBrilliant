// Central analytics helper. Every tracked interaction goes through trackEvent so
// event names stay stable and decoupled from visible CTA copy, per the
// Bare Brilliant analytics event taxonomy (page_view, cta_click, house_card_click,
// product_view, filter_change, shortlist_saved, shortlist_shared, faq_expand,
// micro_lead_created, conversation_handoff, consultation_booked, order_confirmed,
// aftercare_requested, detail_expand, product_click).
export type AnalyticsEventName =
  | "page_view"
  | "cta_click"
  | "house_card_click"
  | "product_view"
  | "product_click"
  | "filter_change"
  | "shortlist_saved"
  | "shortlist_shared"
  | "faq_expand"
  | "detail_expand"
  | "micro_lead_created"
  | "conversation_handoff"
  | "consultation_booked"
  | "order_confirmed"
  | "aftercare_requested";

export type AnalyticsPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function trackEvent(name: AnalyticsEventName, payload: AnalyticsPayload = {}): void {
  const event = { event: name, ...payload, timestamp: Date.now() };

  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push(event);
  }

  if (import.meta.env.DEV) {
    console.debug("[analytics]", event);
  }
}
