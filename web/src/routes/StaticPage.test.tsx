import { describe, it, expect, vi, afterEach } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { StaticPage } from "./StaticPage.js";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("StaticPage", () => {
  it("renders the fetched page title and content", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: () =>
          Promise.resolve({
            slug: "terms-conditions",
            title: "Terms & Conditions",
            contentHtml: "<p>Placeholder terms and conditions content.</p>",
            updatedAt: "2026-01-01T00:00:00.000Z"
          })
      })
    );

    render(<StaticPage slug="terms-conditions" />);

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Terms & Conditions" })).toBeInTheDocument();
    });
    expect(screen.getByText("Placeholder terms and conditions content.")).toBeInTheDocument();
  });

  it("shows an error message when the page cannot be loaded", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, json: () => Promise.resolve({}) }));

    render(<StaticPage slug="does-not-exist" />);

    await waitFor(() => {
      expect(screen.getByText(/could not be loaded/i)).toBeInTheDocument();
    });
  });

  it("renders the dedicated contact layout and submits the inquiry form", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: () =>
          Promise.resolve({
            slug: "contact-us",
            title: "Contact Us",
            contentHtml: "<p>Placeholder contact us content.</p>",
            updatedAt: "2026-08-11T00:00:00.000Z"
          })
      })
    );

    render(
      <MemoryRouter>
        <StaticPage slug="contact-us" />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Contact Us" })).toBeInTheDocument();
    });

    fireEvent.change(screen.getByPlaceholderText("Name"), { target: { value: "Anshuman" } });
    fireEvent.change(screen.getByPlaceholderText("Email"), { target: { value: "anshuman@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("Tell us what you are looking for"), {
      target: { value: "Need help selecting an anniversary ring." }
    });
    fireEvent.click(screen.getByRole("button", { name: "Request Guidance" }));

    expect(screen.getByText(/request received/i)).toBeInTheDocument();
  });
});
