import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import Forbidden from "./Forbidden";

describe("Forbidden", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("shows percentage from rate limit response", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({ resources: { core: { limit: 60, remaining: 30 } } }),
        { status: 200 },
      ),
    );

    render(
      <MemoryRouter>
        <Forbidden />
      </MemoryRouter>,
    );

    await waitFor(() => expect(screen.getByText(/50%/)).toBeInTheDocument());
  });
});
