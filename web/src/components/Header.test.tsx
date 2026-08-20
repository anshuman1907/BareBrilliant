import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Header } from "./Header.js";
import { ShortlistProvider } from "../contexts/ShortlistContext.js";

function mockFetch(shortlistItemCount: number): void {
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/api/shortlist")) {
        return Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ items: Array.from({ length: shortlistItemCount }, () => ({})) })
        });
      }
      return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({}) });
    })
  );
}

function renderHeader(shortlistItemCount = 0): void {
  mockFetch(shortlistItemCount);
  render(
    <MemoryRouter>
      <ShortlistProvider>
        <Header />
      </ShortlistProvider>
    </MemoryRouter>
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Header", () => {
  it("renders the house navigation", () => {
    renderHeader();

    expect(screen.getByRole("link", { name: "The Proposal" })).toHaveAttribute("href", "/the-proposal");
    expect(screen.getByRole("link", { name: "The Vow" })).toHaveAttribute("href", "/the-vow");
    expect(screen.getByRole("link", { name: "The Chapters" })).toHaveAttribute("href", "/the-chapters");
    expect(screen.getByRole("link", { name: "Private Commission" })).toHaveAttribute(
      "href",
      "/private-commission"
    );
    expect(screen.getByRole("link", { name: "Why Natural" })).toHaveAttribute("href", "/why-natural");
    expect(screen.getByRole("link", { name: "Our House" })).toHaveAttribute("href", "/our-house");
  });

  it("links the logo back to the homepage", () => {
    renderHeader();

    expect(screen.getByRole("link", { name: "Bare Brilliant" })).toHaveAttribute("href", "/");
  });

  it("routes Start Your Ring through the /chat conversation gateway", () => {
    renderHeader();

    expect(screen.getByRole("link", { name: "Start Your Ring" })).toHaveAttribute(
      "href",
      "/chat?intent=proposal&source=global-nav"
    );
  });

  it("links to the shortlist and shows the item count once loaded", async () => {
    renderHeader(3);

    const link = screen.getByRole("link", { name: /shortlist/i });
    expect(link).toHaveAttribute("href", "/shortlist");
    await waitFor(() => expect(link).toHaveTextContent("3"));
  });

  it("hides the shortlist count badge when empty", async () => {
    renderHeader(0);

    await waitFor(() => expect(screen.getByRole("link", { name: /shortlist/i })).toBeInTheDocument());
    expect(screen.queryByTestId("shortlist-count")).not.toBeInTheDocument();
  });
});
