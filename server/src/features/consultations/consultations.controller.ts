import type { Request, Response } from "express";
import { dbPool } from "../../shared/db/pool.js";
import { createConsultation } from "./consultations.service.js";

export async function createConsultationController(req: Request, res: Response): Promise<void> {
  const consultation = await createConsultation(dbPool, req.body);
  res.status(201).json(consultation);
}
