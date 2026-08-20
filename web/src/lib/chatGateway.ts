// The /chat conversation gateway is the v1 replacement for the engineered Bare Brief.
// Every "Start Your Ring" / "Talk to Bare Brilliant" / guidance CTA across the site routes
// here with intent + source (+ design/upload/items/order/draft/type context where relevant)
// instead of a bespoke multi-step questionnaire. See buildChatHref for the single place
// that constructs these URLs so routes stay consistent with the PDF's interaction maps.

export const WHATSAPP_NUMBER = "+919217691004";

export interface ChatGatewayParams {
  intent?: string;
  source?: string;
  design?: string;
  upload?: string;
  items?: string;
  order?: string;
  draft?: string;
  type?: string;
}

export function buildChatHref(params: ChatGatewayParams): string {
  const searchParams = new URLSearchParams();
  if (params.intent) searchParams.set("intent", params.intent);
  if (params.source) searchParams.set("source", params.source);
  if (params.design) searchParams.set("design", params.design);
  if (params.upload) searchParams.set("upload", params.upload);
  if (params.items) searchParams.set("items", params.items);
  if (params.order) searchParams.set("order", params.order);
  if (params.draft) searchParams.set("draft", params.draft);
  if (params.type) searchParams.set("type", params.type);

  const query = searchParams.toString();
  return query ? `/chat?${query}` : "/chat";
}

export function buildWhatsAppHref(message: string): string {
  const digitsOnly = WHATSAPP_NUMBER.replace(/[^\d]/g, "");
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}
