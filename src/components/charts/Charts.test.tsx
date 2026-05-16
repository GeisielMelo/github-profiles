import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import Charts from "./Charts";

describe("Charts", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders chart headings after fetch", async () => {
    const repos = [
      { name: "a", language: "TS", topics: ["x"], stargazers_count: 1 },
      { name: "b", language: null, topics: [], stargazers_count: 0 },
    ];
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify(repos), { status: 200 }),
    );

    render(
      <MemoryRouter initialEntries={["/u"]}>
        <Routes>
          <Route path="/:user" element={<Charts />} />
        </Routes>
      </MemoryRouter>,
    );

    await waitFor(
      () =>
        expect(
          screen.getByRole("heading", { name: /most used languages/i }),
        ).toBeInTheDocument(),
      { timeout: 3000 },
    );
  });
});
