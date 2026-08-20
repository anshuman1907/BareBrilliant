import type { Pool } from "pg";
import type { OrderDraftDTO, OrderDraftInput } from "./orderDrafts.types.js";

interface OrderDraftRow {
  id: number;
  design_name: string;
  design_slug: string | null;
  design_image_url: string | null;
  metal: string;
  ring_size: string | null;
  centre_diamond_description: string;
  gia_report_number: string | null;
  centre_stone_dimensions: string | null;
  accent_diamonds_description: string | null;
  engraving: string | null;
  creation_target_days: number;
  price_centre_diamond: string;
  price_accent_diamonds: string;
  price_metal: string;
  price_making: string;
  price_gst: string;
  status: string;
  order_id: number | null;
  created_at: Date;
}

function toOrderDraftDTO(row: OrderDraftRow): OrderDraftDTO {
  const centreDiamond = Number(row.price_centre_diamond);
  const accentDiamonds = Number(row.price_accent_diamonds);
  const metal = Number(row.price_metal);
  const making = Number(row.price_making);
  const gst = Number(row.price_gst);

  return {
    draftId: row.id,
    status: row.status === "confirmed" ? "confirmed" : "pending",
    designName: row.design_name,
    designSlug: row.design_slug,
    designImageUrl: row.design_image_url,
    metal: row.metal,
    ringSize: row.ring_size,
    centreDiamondDescription: row.centre_diamond_description,
    giaReportNumber: row.gia_report_number,
    centreStoneDimensions: row.centre_stone_dimensions,
    accentDiamondsDescription: row.accent_diamonds_description,
    engraving: row.engraving,
    creationTargetDays: row.creation_target_days,
    priceBreakup: {
      centreDiamond,
      accentDiamonds,
      metal,
      making,
      gst,
      total: centreDiamond + accentDiamonds + metal + making + gst
    },
    orderId: row.order_id,
    createdAt: row.created_at.toISOString()
  };
}

export async function insertOrderDraft(pool: Pool, input: OrderDraftInput): Promise<OrderDraftDTO> {
  const result = await pool.query<OrderDraftRow>(
    `INSERT INTO order_draft
       (design_name, design_slug, design_image_url, metal, ring_size, centre_diamond_description,
        gia_report_number, centre_stone_dimensions, accent_diamonds_description, engraving,
        creation_target_days, price_centre_diamond, price_accent_diamonds, price_metal, price_making, price_gst)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
     RETURNING *`,
    [
      input.designName,
      input.designSlug ?? null,
      input.designImageUrl ?? null,
      input.metal,
      input.ringSize ?? null,
      input.centreDiamondDescription,
      input.giaReportNumber ?? null,
      input.centreStoneDimensions ?? null,
      input.accentDiamondsDescription ?? null,
      input.engraving ?? null,
      input.creationTargetDays ?? 15,
      input.priceCentreDiamond,
      input.priceAccentDiamonds ?? 0,
      input.priceMetal,
      input.priceMaking,
      input.priceGst
    ]
  );
  return toOrderDraftDTO(result.rows[0]!);
}

export async function findOrderDraftById(pool: Pool, draftId: number): Promise<OrderDraftDTO | undefined> {
  const result = await pool.query<OrderDraftRow>("SELECT * FROM order_draft WHERE id = $1", [draftId]);
  const row = result.rows[0];
  return row ? toOrderDraftDTO(row) : undefined;
}

export async function markOrderDraftConfirmed(pool: Pool, draftId: number, orderId: number): Promise<void> {
  await pool.query("UPDATE order_draft SET status = 'confirmed', order_id = $2 WHERE id = $1", [draftId, orderId]);
}
