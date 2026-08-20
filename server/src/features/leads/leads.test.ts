import { describe, it, expect, afterAll } from "vitest";
import express from "express";
import request from "supertest";
import { leadsRoutes } from "./leads.routes.js";
import { errorHandler } from "../../shared/http/errorHandler.js";
import { dbPool } from "../../shared/db/pool.js";

afterAll(async () => {
  await dbPool.end();
});

function buildApp(): express.Express {
  const app = express();
  app.use(express.json());
  app.use("/api/leads", leadsRoutes);
  app.use(errorHandler);
  return app;
}

describe("leadsRoutes", () => {
  it("creates a micro lead from the Diamond Guide budget form", async () => {
    const response = await request(buildApp()).post("/api/leads/micro").send({
      name: "Ada",
      whatsapp: "+919876543210",
      budget: 200000,
      shape: "round",
      source: "diamond-guide"
    });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      name: "Ada",
      whatsapp: "+919876543210",
      budget: 200000,
      shape: "round",
      source: "diamond-guide"
    });
    expect(response.body.id).toEqual(expect.any(Number));
  });

  it("allows budget and shape to be omitted", async () => {
    const response = await request(buildApp()).post("/api/leads/micro").send({
      name: "Ada",
      whatsapp: "+919876543210",
      source: "diamond-guide"
    });

    expect(response.status).toBe(201);
    expect(response.body.budget).toBeNull();
    expect(response.body.shape).toBeNull();
  });

  it("responds 400 when whatsapp is missing", async () => {
    const response = await request(buildApp()).post("/api/leads/micro").send({ name: "Ada", source: "diamond-guide" });

    expect(response.status).toBe(400);
  });

  it("responds 400 when source is missing", async () => {
    const response = await request(buildApp())
      .post("/api/leads/micro")
      .send({ name: "Ada", whatsapp: "+919876543210" });

    expect(response.status).toBe(400);
  });
});
