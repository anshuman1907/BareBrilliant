import { Router } from "express";
import { asyncHandler } from "../../shared/http/asyncHandler.js";
import { createConsultationController } from "./consultations.controller.js";

export const consultationsRoutes = Router();
consultationsRoutes.post("/", asyncHandler(createConsultationController));
