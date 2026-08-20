import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ShortlistPage } from "./ShortlistPage.js";
import { ShortlistProvider } from "../contexts/ShortlistContext.js";
import type { ShortlistDTO } from "../lib/shortlistTypes.js";

function buildShortlist(overrides: Partial<ShortlistDTO> = {}): ShortlistDTO {
  return {
    items: [
      {
        itemId: "241257",
        productId: 1,
        categorySlug: "wedding-rings",
        name: "Low Dome Basket Ring",
        slug: "low-dome-basket-ring",
        price: 100000,
        compareAtPrice: null,
        imageUrl: null,
        metal: "Platinum"
      }
    ],
    ...overrides
  };
}

function jsonResponse(body: unknown): Response {
  return { ok: true, status: 200, json: () => Promise.resolve(body) } as Response;
}

function mockFetchRouter(shortlistBody: unknown): void {
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/api/shortlist")) {
        return Promise.resolve(jsonResponse(shortlistBody));
      }
      return Promise.resolve(jsonResponse({}));
    })
  );
}

function renderShortlistPage(): void {
  render(
    <MemoryRouter>
      <ShortlistProvider>
        <ShortlistPage />
      </ShortlistProvider>
    </MemoryRouter>
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ShortlistPage", () => {
  it("shows an empty state with a link back to shopping when there are no items", async () => {
    mockFetchRouter({ items: [] });
    renderShortlistPage();

    expect(await screen.findByText(/nothing saved here yet/i)).toBeInTheDocument();
  });

  it("renders shortlist items linking to their product detail page", async () => {
    mockFetchRouter(buildShortlist());
    renderShortlistPage();

    const links = await screen.findAllByRole("link", { name: "Low Dome Basket Ring" });
    for (const link of links) {
      expect(link).toHaveAttribute("href", "/wedding-rings/low-dome-basket-ring-item-241257");
    }
    expect(screen.getByText("₹1,00,000")).toBeInTheDocument();
  });

  it("links Talk Through My Shortlist to the /chat gateway with the saved item ids", async () => {
    mockFetchRouter(buildShortlist());
    renderShortlistPage();
    await screen.findByText("Low Dome Basket Ring");

    expect(screen.getByRole("link", { name: "Talk Through My Shortlist" })).toHaveAttribute(
      "href",
      "/chat?intent=shortlist&source=shortlist&items=241257"
    );
  });

  it("links Ask About This Design to the /chat gateway with product context", async () => {
    mockFetchRouter(buildShortlist());
    renderShortlistPage();
    await screen.findByText("Low Dome Basket Ring");

    expect(screen.getByRole("link", { name: "Ask About This Design" })).toHaveAttribute(
      "href",
      "/chat?intent=product-question&source=shortlist&design=low-dome-basket-ring"
    );
  });

  it("removes the item from the shortlist when Remove is clicked", async () => {
    mockFetchRouter(buildShortlist());
    renderShortlistPage();
    await screen.findByText("Low Dome Basket Ring");

    vi.mocked(fetch).mockResolvedValueOnce(jsonResponse({ items: [] }));
    fireEvent.click(screen.getByRole("button", { name: "Remove" }));

    await waitFor(() => expect(screen.getByText(/nothing saved here yet/i)).toBeInTheDocument());
  });
});
