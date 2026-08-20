import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { OrderStatusPage } from "./OrderStatusPage.js";
import type { OrderDTO } from "../lib/orderTypes.js";

function buildOrder(overrides: Partial<OrderDTO> = {}): OrderDTO {
  return {
    orderId: 99,
    status: "diamond_setting",
    subtotal: 263100,
    shippingAddress: {
      name: "",
      line1: "",
      line2: null,
      city: "",
      state: "",
      postalCode: "",
      country: "",
      phone: null
    },
    items: [{ itemId: null, name: "The Aurora", price: 263100, quantity: 1, imageUrl: null, lineTotal: 263100 }],
    createdAt: new Date().toISOString(),
    ...overrides
  };
}

function jsonResponse(body: unknown, status = 200): Response {
  return { ok: status >= 200 && status < 300, status, json: () => Promise.resolve(body) } as Response;
}

function renderPage(order: OrderDTO): void {
  vi.stubGlobal("fetch", vi.fn(() => Promise.resolve(jsonResponse(order))));

  render(
    <MemoryRouter initialEntries={[`/orders/${order.orderId}`]}>
      <Routes>
        <Route path="/orders/:orderId" element={<OrderStatusPage />} />
      </Routes>
    </MemoryRouter>
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("OrderStatusPage", () => {
  it("renders the order id and marks stages up to and including the current one", async () => {
    renderPage(buildOrder({ status: "diamond_setting" }));

    expect(await screen.findByText("Order #99")).toBeInTheDocument();
    expect(screen.getByText("Diamond Setting")).toBeInTheDocument();
    expect(screen.getByText("Delivered")).toBeInTheDocument();
  });

  it("links Message Your Advisor to a WhatsApp deep link carrying the order id", async () => {
    renderPage(buildOrder({ orderId: 42 }));

    const link = await screen.findByRole("link", { name: "Message Your Advisor" });
    expect(link.getAttribute("href")).toContain("wa.me");
    expect(link.getAttribute("href")).toContain("order%20%2342");
  });
});
