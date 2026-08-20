import type { Pool } from "pg";
import { ensureSessionId, findSessionId } from "../../shared/session/ensureSession.js";
import { NotFoundError } from "../../shared/errors/index.js";
import { findVariantIdByItemId } from "../../shared/catalog/variantLookup.js";
import { addShortlistItem, findShortlist, removeShortlistItem } from "./shortlist.repository.js";
import type { ShortlistDTO } from "./shortlist.types.js";

async function resolveVariantId(pool: Pool, itemId: string): Promise<number> {
  const variantId = await findVariantIdByItemId(pool, itemId);
  if (variantId === undefined) {
    throw new NotFoundError(`product not found: ${itemId}`);
  }
  return variantId;
}

export async function getShortlist(pool: Pool, token: string): Promise<ShortlistDTO> {
  const sessionId = await findSessionId(pool, token);
  return findShortlist(pool, sessionId);
}

export async function addToShortlist(pool: Pool, token: string, itemId: string): Promise<ShortlistDTO> {
  const variantId = await resolveVariantId(pool, itemId);
  const sessionId = await ensureSessionId(pool, token);
  await addShortlistItem(pool, sessionId, variantId);
  return findShortlist(pool, sessionId);
}

export async function removeFromShortlist(pool: Pool, token: string, itemId: string): Promise<ShortlistDTO> {
  const variantId = await resolveVariantId(pool, itemId);
  const sessionId = await ensureSessionId(pool, token);
  await removeShortlistItem(pool, sessionId, variantId);
  return findShortlist(pool, sessionId);
}
