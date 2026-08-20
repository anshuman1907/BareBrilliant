import { Router } from "express";
import { asyncHandler } from "../../shared/http/asyncHandler.js";
import {
  confirmOrderDraftController,
  createOrderDraftController,
  downloadOrderDraftSummaryController,
  getOrderDraftController
} from "./orderDrafts.controller.js";

export const orderDraftsRoutes = Router();
orderDraftsRoutes.post("/", asyncHandler(createOrderDraftController));
orderDraftsRoutes.get("/:draftId", asyncHandler(getOrderDraftController));
orderDraftsRoutes.post("/:draftId/confirm", asyncHandler(confirmOrderDraftController));
orderDraftsRoutes.get("/:draftId/summary.pdf", asyncHandler(downloadOrderDraftSummaryController));
