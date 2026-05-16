import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ChartsSkeleton from "./ChartsSkeleton";

describe("ChartsSkeleton", () => {
  it("renders 3 placeholder blocks", () => {
    render(<ChartsSkeleton />);
    expect(screen.getAllByRole("status")).toHaveLength(3);
  });
});
