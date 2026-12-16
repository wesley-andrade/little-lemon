import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ConfirmedBooking from "./ConfirmedBooking";

const renderPage = (state) =>
  render(
    <MemoryRouter initialEntries={[{ pathname: "/confirmed", state }]}>
      <ConfirmedBooking />
    </MemoryRouter>,
  );

test("shows the confirmation message and the booking details", () => {
  renderPage({
    date: "2026-12-20",
    time: "18:00",
    guests: 1,
    occasion: "Birthday",
  });
  expect(screen.getByText("Booking confirmed!")).toHaveFocus();
  expect(
    screen.getByText("Dec 20, 2026 at 18:00 · 1 guest · Birthday"),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "Make another booking" }),
  ).toHaveAttribute("href", "/booking");
});

test("still confirms when opened without booking details", () => {
  renderPage(undefined);
  expect(screen.getByText("Booking confirmed!")).toBeInTheDocument();
});
