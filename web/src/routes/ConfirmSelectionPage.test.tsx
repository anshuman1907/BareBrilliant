import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { ConfirmSelectionPage } from "./ConfirmSelectionPage.js";
import type { OrderDraftDTO } from "../lib/orderDraftTypes.js";

function buildDraft(overrides: Partial<OrderDraftDTO> = {}): OrderDraftDTO {
  return {
    draftId: 7,
    status: "pending",
    designName: "The Aurora",
    designSlug: "the-aurora",
    designImageUrl: null,
    metal: "18K White Gold",
    ringSize: "12",
    centreDiamondDescription: "1.02 ct Oval · G · VS1",
    giaReportNumber: "GIA-1234567890",
    centreStoneDimensions: null,
    accentDiamondsDescription: null,
    engraving: null,
    creationTargetDays: 15,
    priceBreakup: { centreDiamond: 180000, accentDiamonds: 20000, metal: 40000, making: 15000, gst: 8100, total: 263100 },
    orderId: null,
    createdAt: new Date().toISOString(),
    ...overrides
  };
}

function jsonResponse(body: unknown, status = 200): Response {
  return { ok: status >= 200 && status < 300, status, json: () => Promise.resolve(body) } as Response;
}

function renderPage(draft: OrderDraftDTO): void {
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("/confirm") && init?.method === "POST") {
        return Promise.resolve(jsonResponse({ orderId: 99 }, 200));
      }
      if (url.includes("/api/order-drafts/")) {
        return Promise.resolve(jsonResponse(draft));
      }
      return Promise.resolve(jsonResponse({}));
    })
  );

  render(
    <MemoryRouter initialEntries={[`/confirm-selection/${draft.draftId}`]}>
      <Routes>
        <Route path="/confirm-selection/:draftId" element={<ConfirmSelectionPage />} />
        <Route path="/orders/:orderId" element={<p>Order status page</p>} />
      </Routes>
    </MemoryRouter>
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ConfirmSelectionPage", () => {
  it("renders the selection summary and price breakup once loaded", async () => {
    renderPage(buildDraft());

    expect(await screen.findByText("The Aurora")).toBeInTheDocument();
    expect(screen.getByText("1.02 ct Oval · G · VS1")).toBeInTheDocument();
    expect(screen.getByText("₹2,63,100")).toBeInTheDocument();
  });

  it("disables Confirm & Begin Creation until the review checkbox is checked", async () => {
    renderPage(buildDraft());
    await screen.findByText("The Aurora");

    const confirmButton = screen.getByRole("button", { name: /confirm & begin creation/i });
    expect(confirmButton).toBeDisabled();

    fireEvent.click(screen.getByRole("checkbox"));
    expect(confirmButton).not.toBeDisabled();
  });

  it("confirms the draft and navigates to the order status page", async () => {
    renderPage(buildDraft());
    await screen.findByText("The Aurora");

    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: /confirm & begin creation/i }));

    expect(await screen.findByText("Order status page")).toBeInTheDocument();
  });

  it("shows an already-confirmed state instead of the form when the draft is confirmed", async () => {
    renderPage(buildDraft({ status: "confirmed", orderId: 55 }));

    expect(await screen.findByText(/already been confirmed/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /view your order status/i })).toHaveAttribute("href", "/orders/55");
  });
});
