import { describe, it, expect, afterAll } from "vitest";
import { Pool } from "pg";
import { randomUUID } from "node:crypto";
import { NotFoundError } from "../../shared/errors/index.js";
import { getShortlist, addToShortlist, removeFromShortlist } from "./shortlist.service.js";

const pool = new Pool({
  connectionString:
    process.env["DATABASE_URL"] ?? "postgres://barebrilliant:barebrilliant@localhost:5432/barebrilliant"
});

afterAll(async () => {
  await pool.end();
});

describe("shortlist.service", () => {
  it("returns an empty shortlist for a brand new token without creating a session row", async () => {
    expect(await getShortlist(pool, `shortlist-service-new-${randomUUID()}`)).toEqual({ items: [] });
  });

  it("adds an item and returns the updated shortlist", async () => {
    const token = `shortlist-service-${randomUUID()}`;
    const shortlist = await addToShortlist(pool, token, "241257");

    expect(shortlist.items).toHaveLength(1);
    expect(shortlist.items[0]).toMatchObject({ itemId: "241257" });
  });

  it("throws NotFoundError when adding an unknown item id", async () => {
    await expect(addToShortlist(pool, `shortlist-service-${randomUUID()}`, "does-not-exist")).rejects.toBeInstanceOf(
      NotFoundError
    );
  });

  it("removes an item from the shortlist", async () => {
    const token = `shortlist-service-${randomUUID()}`;
    await addToShortlist(pool, token, "241257");
    const shortlist = await removeFromShortlist(pool, token, "241257");

    expect(shortlist.items).toEqual([]);
  });
});
