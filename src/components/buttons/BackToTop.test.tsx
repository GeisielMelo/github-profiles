import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import ButtonBackToTop from "./BackToTop";

describe("BackToTop", () => {
  it("renders accessible button", () => {
    render(<ButtonBackToTop />);
    expect(screen.getByRole("button", { name: /back to top/i })).toBeInTheDocument();
  });

  it("scrolls to top on click", async () => {
    const scrollTo = vi.fn();
    window.scrollTo = scrollTo as typeof window.scrollTo;

    render(<ButtonBackToTop />);
    await userEvent.click(screen.getByRole("button", { name: /back to top/i }));

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });
});
