import type { Request, Response } from "express";
import { dbPool } from "../../shared/db/pool.js";
import { createMicroLead } from "./leads.service.js";

export async function createMicroLeadController(req: Request, res: Response): Promise<void> {
  const lead = await createMicroLead(dbPool, req.body);
  res.status(201).json(lead);
}
