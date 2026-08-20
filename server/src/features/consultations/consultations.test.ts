import { describe, it, expect, afterAll } from "vitest";
import express from "express";
import request from "supertest";
import { consultationsRoutes } from "./consultations.routes.js";
import { errorHandler } from "../../shared/http/errorHandler.js";
import { dbPool } from "../../shared/db/pool.js";

afterAll(async () => {
  await dbPool.end();
});

function buildApp(): express.Express {
  const app = express();
  app.use(express.json());
  app.use("/api/consultations", consultationsRoutes);
  app.use(errorHandler);
  return app;
}

describe("consultationsRoutes", () => {
  it("books a consultation", async () => {
    const response = await request(buildApp()).post("/api/consultations").send({
      name: "Ada",
      phone: "+919876543210",
      email: "ada@example.com",
      consultationType: "ring-consultation",
      slot: "2026-09-01T10:00:00.000Z",
      source: "book-consultation"
    });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({ name: "Ada", consultationType: "ring-consultation" });
  });

  it("responds 400 for an unrecognized consultationType", async () => {
    const response = await request(buildApp()).post("/api/consultations").send({
      name: "Ada",
      phone: "+919876543210",
      consultationType: "bogus",
      slot: "2026-09-01T10:00:00.000Z",
      source: "book-consultation"
    });

    expect(response.status).toBe(400);
  });

  it("responds 400 when slot is missing", async () => {
    const response = await request(buildApp()).post("/api/consultations").send({
      name: "Ada",
      phone: "+919876543210",
      consultationType: "quick-question",
      source: "book-consultation"
    });

    expect(response.status).toBe(400);
  });
});
