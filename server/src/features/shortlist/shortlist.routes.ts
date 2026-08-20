import { Router } from "express";
import { asyncHandler } from "../../shared/http/asyncHandler.js";
import {
  addShortlistItemController,
  getShortlistController,
  removeShortlistItemController
} from "./shortlist.controller.js";

export const shortlistRoutes = Router();
shortlistRoutes.get("/", asyncHandler(getShortlistController));
shortlistRoutes.post("/items", asyncHandler(addShortlistItemController));
shortlistRoutes.delete("/items/:itemId", asyncHandler(removeShortlistItemController));
