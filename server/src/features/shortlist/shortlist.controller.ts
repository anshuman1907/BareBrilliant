import type { Request, Response } from "express";
import { dbPool } from "../../shared/db/pool.js";
import { ValidationError } from "../../shared/errors/index.js";
import { addToShortlist, getShortlist, removeFromShortlist } from "./shortlist.service.js";

function parseItemId(body: unknown): string {
  const itemId = (body as { itemId?: unknown } | null)?.itemId;
  if (typeof itemId !== "string" || itemId.trim() === "") {
    throw new ValidationError("itemId is required");
  }
  return itemId;
}

export async function getShortlistController(req: Request, res: Response): Promise<void> {
  const shortlist = await getShortlist(dbPool, req.sessionToken);
  res.status(200).json(shortlist);
}

export async function addShortlistItemController(req: Request, res: Response): Promise<void> {
  const itemId = parseItemId(req.body);
  const shortlist = await addToShortlist(dbPool, req.sessionToken, itemId);
  res.status(200).json(shortlist);
}

export async function removeShortlistItemController(req: Request, res: Response): Promise<void> {
  const itemId = req.params["itemId"] ?? "";
  const shortlist = await removeFromShortlist(dbPool, req.sessionToken, itemId);
  res.status(200).json(shortlist);
}
