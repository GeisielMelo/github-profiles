import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import User from "./User";

const userFixture = {
  login: "octocat",
  avatar_url: "https://avatars.githubusercontent.com/octocat",
  html_url: "https://github.com/octocat",
  name: "The Octocat",
  company: "GitHub",
  blog: "",
  location: "San Francisco",
  email: null,
  hireable: true,
  bio: "Hello world",
  twitter_username: null,
  public_repos: 8,
  followers: 1000,
  following: 5,
  created_at: "2011-01-25T00:00:00Z",
};

describe("User", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders avatar with descriptive alt and profile info after load", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify(userFixture), { status: 200 }),
    );

    render(
      <MemoryRouter initialEntries={["/octocat"]}>
        <Routes>
          <Route path="/:user" element={<User />} />
        </Routes>
      </MemoryRouter>,
    );

    await waitFor(() => expect(screen.getByText(/the octocat/i)).toBeInTheDocument());
    expect(screen.getByRole("img", { name: /octocat's avatar/i })).toBeInTheDocument();
    expect(screen.getByText("GitHub")).toBeInTheDocument();
    expect(screen.getByText("San Francisco")).toBeInTheDocument();
    expect(screen.getByText(/open to work/i)).toBeInTheDocument();
  });
});
