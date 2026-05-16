import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import RepositoriesSkeleton from "./RepositoriesSkeleton";

describe("RepositoriesSkeleton", () => {
  it("renders 8 placeholder cards", () => {
    render(<RepositoriesSkeleton />);
    expect(screen.getAllByRole("status")).toHaveLength(8);
  });
});
