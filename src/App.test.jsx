import { render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import App from "./App";

afterEach(() => vi.unstubAllGlobals());

test("lists every category on the home page", () => {
  window.history.pushState({}, "", "/");
  const { container } = render(<App />);
  expect(container.querySelectorAll(".cardHome")).toHaveLength(7);
});

test("shows the headlines of a category", async () => {
  const article = {
    title: "A headline",
    url: "https://example.com/a",
    publishedAt: "2026-01-01T00:00:00Z",
    source: { name: "Example" },
  };
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ articles: [article], totalResults: 1 }),
  });
  vi.stubGlobal("fetch", fetchMock);
  window.history.pushState({}, "", "/sports");
  render(<App />);
  expect(await screen.findByText("A headline")).toBeInTheDocument();
  expect(fetchMock.mock.calls[0][0]).toContain("category=sports");
});

test("says why the news could not be loaded", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ message: "Your API key is missing." }),
    })
  );
  window.history.pushState({}, "", "/health");
  render(<App />);
  expect(await screen.findByRole("alert")).toHaveTextContent("API key is missing");
});
