import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect } from "vitest";
import Home from "./Home";

const renderHome = () =>
  render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:user" element={<div>profile</div>} />
      </Routes>
    </MemoryRouter>,
  );

describe("Home", () => {
  it("renders search input with accessible label", () => {
    renderHome();
    expect(screen.getByLabelText(/github username/i)).toBeInTheDocument();
  });

  it("navigates to /:user on submit", async () => {
    renderHome();
    await userEvent.type(screen.getByLabelText(/github username/i), "octocat");
    await userEvent.click(screen.getByRole("button", { name: /search/i }));
    expect(screen.getByText("profile")).toBeInTheDocument();
  });

  it("submits on Enter", async () => {
    renderHome();
    await userEvent.type(screen.getByLabelText(/github username/i), "octocat{enter}");
    expect(screen.getByText("profile")).toBeInTheDocument();
  });
});
