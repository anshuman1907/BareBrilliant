import { describe, it, expect } from "vitest";
import { currentStageIndex, ORDER_STATUS_STAGES } from "./orderStatus.js";

describe("currentStageIndex", () => {
  it("maps each known status key to its stage index", () => {
    expect(currentStageIndex("order_confirmed")).toBe(0);
    expect(currentStageIndex("diamond_setting")).toBe(2);
    expect(currentStageIndex("delivered")).toBe(ORDER_STATUS_STAGES.length - 1);
  });

  it("maps the legacy 'placed' status to the first stage", () => {
    expect(currentStageIndex("placed")).toBe(0);
  });

  it("falls back to the first stage for an unrecognized status", () => {
    expect(currentStageIndex("something-unexpected")).toBe(0);
  });
});
