import type { Pool } from "pg";
import { ConflictError, NotFoundError, ValidationError } from "../../shared/errors/index.js";
import { findOrderDraftById, insertOrderDraft, markOrderDraftConfirmed } from "./orderDrafts.repository.js";
import type { OrderDraftDTO, OrderDraftInput } from "./orderDrafts.types.js";

function parseDraftId(raw: string): number {
  const draftId = Number(raw);
  if (!Number.isInteger(draftId)) {
    throw new ValidationError("draftId must be an integer");
  }
  return draftId;
}

export async function createOrderDraft(pool: Pool, input: OrderDraftInput): Promise<OrderDraftDTO> {
  if (!input.designName?.trim()) throw new ValidationError("designName is required");
  if (!input.metal?.trim()) throw new ValidationError("metal is required");
  if (!input.centreDiamondDescription?.trim()) throw new ValidationError("centreDiamondDescription is required");
  return insertOrderDraft(pool, input);
}

export async function getOrderDraft(pool: Pool, rawDraftId: string): Promise<OrderDraftDTO> {
  const draftId = parseDraftId(rawDraftId);
  const draft = await findOrderDraftById(pool, draftId);
  if (!draft) {
    throw new NotFoundError(`order draft not found: ${draftId}`);
  }
  return draft;
}

// Confirming a draft creates the customer_order the client's advisor will fulfil.
// Shipping details are collected separately through the ongoing /chat conversation —
// this step confirms the design, natural diamond and price, not a delivery address.
export async function confirmOrderDraft(pool: Pool, rawDraftId: string): Promise<{ orderId: number }> {
  const draft = await getOrderDraft(pool, rawDraftId);
  if (draft.status === "confirmed") {
    throw new ConflictError(`order draft already confirmed: ${draft.draftId}`);
  }

  const orderResult = await pool.query<{ id: number }>(
    `INSERT INTO customer_order
       (subtotal, status, shipping_name, shipping_line1, shipping_city, shipping_state, shipping_postal_code, shipping_country)
     VALUES ($1, 'order_confirmed', '', '', '', '', '', '')
     RETURNING id`,
    [draft.priceBreakup.total]
  );
  const orderId = orderResult.rows[0]!.id;

  await pool.query(
    `INSERT INTO customer_order_item (order_id, variant_id, name, price, quantity, image_url)
     VALUES ($1, NULL, $2, $3, 1, $4)`,
    [orderId, draft.designName, draft.priceBreakup.total, draft.designImageUrl]
  );

  await markOrderDraftConfirmed(pool, draft.draftId, orderId);

  return { orderId };
}

export function buildOrderDraftSummaryText(draft: OrderDraftDTO): string {
  const lines = [
    "BARE BRILLIANT — ORDER SUMMARY",
    "Meant, Not Made.",
    "",
    `Design: ${draft.designName}`,
    `Metal: ${draft.metal}`,
    draft.ringSize ? `Ring Size: ${draft.ringSize}` : undefined,
    `Centre Diamond: ${draft.centreDiamondDescription}`,
    draft.giaReportNumber ? `GIA Report: ${draft.giaReportNumber}` : undefined,
    draft.centreStoneDimensions ? `Centre-Stone Dimensions: ${draft.centreStoneDimensions}` : undefined,
    draft.accentDiamondsDescription ? `Accent Diamonds: ${draft.accentDiamondsDescription}` : undefined,
    draft.engraving ? `Engraving: ${draft.engraving}` : undefined,
    `Expected Creation Target: Approx. ${draft.creationTargetDays} days`,
    "",
    "PRICE BREAKUP",
    `Centre Natural Diamond: ${draft.priceBreakup.centreDiamond}`,
    `Accent Diamonds: ${draft.priceBreakup.accentDiamonds}`,
    `Gold / Platinum: ${draft.priceBreakup.metal}`,
    `Making / Crafting: ${draft.priceBreakup.making}`,
    `GST: ${draft.priceBreakup.gst}`,
    `TOTAL: ${draft.priceBreakup.total}`,
    "",
    "PAYMENT",
    `50% advance to begin: ${(draft.priceBreakup.total * 0.5).toFixed(2)}`,
    `Remaining 50% before insured dispatch: ${(draft.priceBreakup.total * 0.5).toFixed(2)}`
  ].filter((line): line is string => line !== undefined);

  return lines.join("\n");
}
