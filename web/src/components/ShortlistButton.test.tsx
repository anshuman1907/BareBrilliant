import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { ShortlistButton } from "./ShortlistButton.js";
import { ShortlistProvider } from "../contexts/ShortlistContext.js";
import type { ShortlistDTO } from "../lib/shortlistTypes.js";

function mockFetchSequence(responses: Array<{ body: unknown; status?: number }>): void {
  const fakeFetch = vi.fn();
  for (const { body, status = 200 } of responses) {
    fakeFetch.mockResolvedValueOnce({ ok: status < 300, status, json: () => Promise.resolve(body) });
  }
  vi.stubGlobal("fetch", fakeFetch);
}

const EMPTY: ShortlistDTO = { items: [] };
const WITH_241257: ShortlistDTO = {
  items: [
    {
      itemId: "241257",
      productId: 1,
      categorySlug: "wedding-rings",
      name: "Test Ring",
      slug: "test-ring",
      price: 1000,
      compareAtPrice: null,
      imageUrl: null,
      metal: "Platinum"
    }
  ]
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ShortlistButton", () => {
  it("starts unpressed when the item is not in the shortlist", async () => {
    mockFetchSequence([{ body: EMPTY }]);

    render(
      <ShortlistProvider>
        <ShortlistButton itemId="241257" />
      </ShortlistProvider>
    );

    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Add to Shortlist" })).toHaveAttribute("aria-pressed", "false")
    );
  });

  it("starts pressed when the item is already in the shortlist", async () => {
    mockFetchSequence([{ body: WITH_241257 }]);

    render(
      <ShortlistProvider>
        <ShortlistButton itemId="241257" />
      </ShortlistProvider>
    );

    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Add to Shortlist" })).toHaveAttribute("aria-pressed", "true")
    );
  });

  it("toggles to pressed on click, calling the shortlist API", async () => {
    mockFetchSequence([{ body: EMPTY }, { body: WITH_241257 }]);

    render(
      <ShortlistProvider>
        <ShortlistButton itemId="241257" />
      </ShortlistProvider>
    );

    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Add to Shortlist" })).toHaveAttribute("aria-pressed", "false")
    );
    fireEvent.click(screen.getByRole("button", { name: "Add to Shortlist" }));

    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Add to Shortlist" })).toHaveAttribute("aria-pressed", "true")
    );
  });
});
