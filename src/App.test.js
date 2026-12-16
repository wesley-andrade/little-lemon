import { render, screen } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  global.fetchAPI = jest.fn(() => ["17:00", "18:00"]);
});

test("renders the reservation button", () => {
  render(<App />);
  expect(
    screen.getByRole("link", { name: /reserve a table/i }),
  ).toBeInTheDocument();
});

test("has a skip link, landmarks and a single h1", () => {
  render(<App />);
  expect(
    screen.getByRole("link", { name: "Skip to main content" }),
  ).toHaveAttribute("href", "#main-content");
  expect(screen.getByRole("banner")).toBeInTheDocument();
  expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
  expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  expect(screen.getAllByRole("navigation").length).toBeGreaterThanOrEqual(3);
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
});

test("sections are named by their headings", () => {
  render(<App />);
  expect(
    screen.getByRole("region", { name: "This Weeks Specials!" }),
  ).toBeInTheDocument();
});
