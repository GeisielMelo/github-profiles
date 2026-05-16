import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import Repositories from "./Repositories";

const repos = Array.from({ length: 12 }).map((_, index) => ({
  id: index,
  name: `repo-${index}`,
  homepage: index === 0 ? "https://example.com" : null,
  description: `desc ${index}`,
  language: "TypeScript",
  topics: [],
  html_url: `https://github.com/u/repo-${index}`,
  stargazers_count: index,
  archived: false,
}));

describe("Repositories", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders initial 9 cards and reveals more on See More", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify(repos), { status: 200 }),
    );

    render(
      <MemoryRouter initialEntries={["/u"]}>
        <Routes>
          <Route path="/:user" element={<Repositories />} />
        </Routes>
      </MemoryRouter>,
    );

    await waitFor(() => expect(screen.getByText("repo-0")).toBeInTheDocument());
    expect(screen.getAllByRole("article")).toHaveLength(9);

    await userEvent.click(screen.getByRole("button", { name: /see more/i }));
    expect(screen.getAllByRole("article")).toHaveLength(12);
  });
});
