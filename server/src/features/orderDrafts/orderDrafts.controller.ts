import type { Request, Response } from "express";
import { dbPool } from "../../shared/db/pool.js";
import { confirmOrderDraft, createOrderDraft, getOrderDraft, buildOrderDraftSummaryText } from "./orderDrafts.service.js";
import type { OrderDraftInput } from "./orderDrafts.types.js";

export async function createOrderDraftController(req: Request, res: Response): Promise<void> {
  const draft = await createOrderDraft(dbPool, req.body as OrderDraftInput);
  res.status(201).json(draft);
}

export async function getOrderDraftController(req: Request, res: Response): Promise<void> {
  const draft = await getOrderDraft(dbPool, req.params["draftId"] ?? "");
  res.status(200).json(draft);
}

export async function confirmOrderDraftController(req: Request, res: Response): Promise<void> {
  const result = await confirmOrderDraft(dbPool, req.params["draftId"] ?? "");
  res.status(200).json(result);
}

export async function downloadOrderDraftSummaryController(req: Request, res: Response): Promise<void> {
  const draft = await getOrderDraft(dbPool, req.params["draftId"] ?? "");
  const summary = buildOrderDraftSummaryText(draft);
  res.status(200);
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Content-Disposition", `attachment; filename="bare-brilliant-order-summary-${draft.draftId}.txt"`);
  res.send(summary);
}
