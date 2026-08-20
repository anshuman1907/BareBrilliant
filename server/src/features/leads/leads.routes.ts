import { Router } from "express";
import { asyncHandler } from "../../shared/http/asyncHandler.js";
import { createMicroLeadController } from "./leads.controller.js";

export const leadsRoutes = Router();
leadsRoutes.post("/micro", asyncHandler(createMicroLeadController));
