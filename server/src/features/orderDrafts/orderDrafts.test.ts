import { describe, it, expect, afterAll } from "vitest";
import express from "express";
import request from "supertest";
import { orderDraftsRoutes } from "./orderDrafts.routes.js";
import { errorHandler } from "../../shared/http/errorHandler.js";
import { dbPool } from "../../shared/db/pool.js";

afterAll(async () => {
  await dbPool.end();
});

function buildApp(): express.Express {
  const app = express();
  app.use(express.json());
  app.use("/api/order-drafts", orderDraftsRoutes);
  app.use(errorHandler);
  return app;
}

const DRAFT_INPUT = {
  designName: "The Aurora",
  designSlug: "the-aurora",
  metal: "18K White Gold",
  ringSize: "12",
  centreDiamondDescription: "1.02 ct Oval · G · VS1",
  giaReportNumber: "GIA-1234567890",
  priceCentreDiamond: 180000,
  priceAccentDiamonds: 20000,
  priceMetal: 40000,
  priceMaking: 15000,
  priceGst: 8100
};

describe("orderDraftsRoutes", () => {
  it("creates a draft and computes the price breakup total", async () => {
    const response = await request(buildApp()).post("/api/order-drafts").send(DRAFT_INPUT);

    expect(response.status).toBe(201);
    expect(response.body.status).toBe("pending");
    expect(response.body.priceBreakup.total).toBe(263100);
  });

  it("fetches a draft by id", async () => {
    const created = await request(buildApp()).post("/api/order-drafts").send(DRAFT_INPUT);
    const draftId = created.body.draftId;

    const response = await request(buildApp()).get(`/api/order-drafts/${draftId}`);

    expect(response.status).toBe(200);
    expect(response.body.designName).toBe("The Aurora");
  });

  it("responds 404 for an unknown draft id", async () => {
    const response = await request(buildApp()).get("/api/order-drafts/999999999");
    expect(response.status).toBe(404);
  });

  it("confirms a draft, creating an order, and rejects confirming it twice", async () => {
    const created = await request(buildApp()).post("/api/order-drafts").send(DRAFT_INPUT);
    const draftId = created.body.draftId;

    const confirmed = await request(buildApp()).post(`/api/order-drafts/${draftId}/confirm`);
    expect(confirmed.status).toBe(200);
    expect(confirmed.body.orderId).toEqual(expect.any(Number));

    const draftAfter = await request(buildApp()).get(`/api/order-drafts/${draftId}`);
    expect(draftAfter.body.status).toBe("confirmed");
    expect(draftAfter.body.orderId).toBe(confirmed.body.orderId);

    const secondConfirm = await request(buildApp()).post(`/api/order-drafts/${draftId}/confirm`);
    expect(secondConfirm.status).toBe(409);
  });

  it("downloads a plain-text order summary", async () => {
    const created = await request(buildApp()).post("/api/order-drafts").send(DRAFT_INPUT);
    const draftId = created.body.draftId;

    const response = await request(buildApp()).get(`/api/order-drafts/${draftId}/summary.pdf`);

    expect(response.status).toBe(200);
    expect(response.text).toContain("The Aurora");
    expect(response.text).toContain("PRICE BREAKUP");
  });
});
