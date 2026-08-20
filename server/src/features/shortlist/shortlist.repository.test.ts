import { describe, it, expect, afterAll, beforeAll } from "vitest";
import { Pool } from "pg";
import { randomUUID } from "node:crypto";
import { ensureSessionId } from "../../shared/session/ensureSession.js";
import { findVariantIdByItemId } from "../../shared/catalog/variantLookup.js";
import { findShortlist, addShortlistItem, removeShortlistItem } from "./shortlist.repository.js";

const pool = new Pool({
  connectionString:
    process.env["DATABASE_URL"] ?? "postgres://barebrilliant:barebrilliant@localhost:5432/barebrilliant"
});

let sessionId: number;
let variantId: number;

beforeAll(async () => {
  sessionId = await ensureSessionId(pool, `shortlist-repo-test-${randomUUID()}`);
  variantId = (await findVariantIdByItemId(pool, "241257"))!;
});

afterAll(async () => {
  await pool.end();
});

describe("shortlist.repository", () => {
  it("returns an empty shortlist for a session with no items", async () => {
    const emptySessionId = await ensureSessionId(pool, `shortlist-repo-empty-${randomUUID()}`);
    expect(await findShortlist(pool, emptySessionId)).toEqual({ items: [] });
  });

  it("adds an item to the shortlist", async () => {
    await addShortlistItem(pool, sessionId, variantId);
    const shortlist = await findShortlist(pool, sessionId);

    expect(shortlist.items).toHaveLength(1);
    expect(shortlist.items[0]).toMatchObject({ itemId: "241257", categorySlug: "wedding-rings" });
  });

  it("is idempotent: adding the same item twice does not duplicate it", async () => {
    await addShortlistItem(pool, sessionId, variantId);
    const shortlist = await findShortlist(pool, sessionId);

    expect(shortlist.items).toHaveLength(1);
  });

  it("removes an item from the shortlist", async () => {
    await removeShortlistItem(pool, sessionId, variantId);
    expect(await findShortlist(pool, sessionId)).toEqual({ items: [] });
  });
});
