import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Skeleton } from "./Skeleton";

describe("Skeleton", () => {
  it("renders with role status and accessible label", () => {
    render(<Skeleton aria-label="loading content" />);
    const el = screen.getByRole("status");
    expect(el).toHaveAccessibleName("loading content");
  });

  it("applies custom className", () => {
    render(<Skeleton className="h-10 w-10" data-testid="sk" />);
    expect(screen.getByTestId("sk").className).toContain("h-10");
  });

  it("applies circle variant", () => {
    render(<Skeleton circle data-testid="sk" />);
    expect(screen.getByTestId("sk").className).toContain("rounded-full");
  });
});
