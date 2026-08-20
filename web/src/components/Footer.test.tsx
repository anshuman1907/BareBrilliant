import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Footer } from "./Footer.js";

function renderFooter(): void {
  render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>
  );
}

describe("Footer", () => {
  it("links to every static content page across all groups", () => {
    renderFooter();

    expect(screen.getByRole("link", { name: "Our Story" })).toHaveAttribute("href", "/about-us");
    expect(screen.getByRole("link", { name: "Craftsmanship" })).toHaveAttribute("href", "/craftsmanship");
    expect(screen.getByRole("link", { name: "The Record" })).toHaveAttribute("href", "/the-record");
    expect(screen.getByRole("link", { name: "Diamond Guide" })).toHaveAttribute("href", "/diamond-guide");
    expect(screen.getByRole("link", { name: "FAQs" })).toHaveAttribute("href", "/faqs");
    expect(screen.getByRole("link", { name: "Shipping & Delivery" })).toHaveAttribute("href", "/shipping-delivery");
    expect(screen.getByRole("link", { name: "Aftercare" })).toHaveAttribute("href", "/aftercare");
    expect(screen.getByRole("link", { name: "Buyback & Exchange" })).toHaveAttribute("href", "/buyback-exchange");
    expect(screen.getByRole("link", { name: "Returns" })).toHaveAttribute("href", "/returns");
    expect(screen.getByRole("link", { name: "Warranty & Resizing" })).toHaveAttribute("href", "/warranty-resizing");
    expect(screen.getByRole("link", { name: "Terms & Conditions" })).toHaveAttribute("href", "/terms");
    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy");
    expect(screen.getByRole("link", { name: "Talk to Bare Brilliant" })).toHaveAttribute("href", "/talk-to-us");
    expect(screen.getByRole("link", { name: "Book a Consultation" })).toHaveAttribute("href", "/book-consultation");
  });

  it("renders a heading for every link group", () => {
    renderFooter();

    expect(screen.getByRole("heading", { name: "About" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Guides" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Client Care" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Policies" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Contact" })).toBeInTheDocument();
  });

  it("shows a copyright line", () => {
    renderFooter();

    expect(screen.getByText(/Meant, Not Made/)).toBeInTheDocument();
  });

  it("shows a thank-you message after submitting the newsletter form with an email", () => {
    renderFooter();

    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "ada@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));

    expect(screen.getByText(/thanks/i)).toBeInTheDocument();
    expect(screen.queryByLabelText("Email address")).not.toBeInTheDocument();
  });

  it("does not submit the newsletter form when the email is blank", () => {
    renderFooter();

    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));

    expect(screen.queryByText(/thanks/i)).not.toBeInTheDocument();
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
  });
});
