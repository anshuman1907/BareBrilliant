import type { ReactElement } from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { ShortlistProvider, useShortlist } from "./ShortlistContext.js";
import type { ShortlistDTO } from "../lib/shortlistTypes.js";

function buildShortlist(overrides: Partial<ShortlistDTO> = {}): ShortlistDTO {
  return {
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
    ],
    ...overrides
  };
}

function mockFetchSequence(responses: Array<{ body: unknown; status?: number }>): void {
  const fakeFetch = vi.fn();
  for (const { body, status = 200 } of responses) {
    fakeFetch.mockResolvedValueOnce({ ok: status < 300, status, json: () => Promise.resolve(body) });
  }
  vi.stubGlobal("fetch", fakeFetch);
}

function TestConsumer(): ReactElement {
  const { shortlist, isLoading, isInShortlist, toggleItem } = useShortlist();
  return (
    <div>
      <span data-testid="loading">{String(isLoading)}</span>
      <span data-testid="count">{shortlist.items.length}</span>
      <span data-testid="has-241257">{String(isInShortlist("241257"))}</span>
      <button onClick={() => void toggleItem("241257")}>Toggle</button>
    </div>
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ShortlistContext", () => {
  it("loads the shortlist on mount", async () => {
    mockFetchSequence([{ body: buildShortlist() }]);

    render(
      <ShortlistProvider>
        <TestConsumer />
      </ShortlistProvider>
    );

    await waitFor(() => expect(screen.getByTestId("count")).toHaveTextContent("1"));
    expect(screen.getByTestId("has-241257")).toHaveTextContent("true");
  });

  it("adds the item when toggled while absent", async () => {
    mockFetchSequence([{ body: buildShortlist({ items: [] }) }, { body: buildShortlist() }]);

    render(
      <ShortlistProvider>
        <TestConsumer />
      </ShortlistProvider>
    );

    await waitFor(() => expect(screen.getByTestId("has-241257")).toHaveTextContent("false"));
    fireEvent.click(screen.getByText("Toggle"));

    await waitFor(() => expect(screen.getByTestId("has-241257")).toHaveTextContent("true"));
  });

  it("removes the item when toggled while present", async () => {
    mockFetchSequence([{ body: buildShortlist() }, { body: buildShortlist({ items: [] }) }]);

    render(
      <ShortlistProvider>
        <TestConsumer />
      </ShortlistProvider>
    );

    await waitFor(() => expect(screen.getByTestId("has-241257")).toHaveTextContent("true"));
    fireEvent.click(screen.getByText("Toggle"));

    await waitFor(() => expect(screen.getByTestId("has-241257")).toHaveTextContent("false"));
  });

  it("falls back to an empty shortlist without an unhandled rejection when the initial load fails", async () => {
    mockFetchSequence([{ body: { message: "boom" }, status: 500 }]);

    render(
      <ShortlistProvider>
        <TestConsumer />
      </ShortlistProvider>
    );

    await waitFor(() => expect(screen.getByTestId("loading")).toHaveTextContent("false"));
    expect(screen.getByTestId("count")).toHaveTextContent("0");
  });
});
