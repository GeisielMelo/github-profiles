import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import UserSkeleton from "./UserSkeleton";

describe("UserSkeleton", () => {
  it("renders status roles for accessibility", () => {
    render(<UserSkeleton />);
    expect(screen.getAllByRole("status").length).toBeGreaterThan(0);
  });
});
