import { render, screen } from "@testing-library/react";
import BookingTable from "./BookingTable";

test("Renders one table row for each booking", () => {
  const bookingData = [
    { date: "2026-12-20", time: "18:00", guests: 2, occasion: "Birthday" },
    { date: "2026-12-21", time: "19:00", guests: 4, occasion: "Anniversary" },
  ];
  render(<BookingTable bookingData={bookingData} />);
  expect(screen.getAllByRole("row")).toHaveLength(3);
  expect(screen.getByText("Anniversary")).toBeInTheDocument();
});

test("Shows a message when there are no bookings", () => {
  render(<BookingTable bookingData={[]} />);
  expect(screen.getByText("No bookings yet.")).toBeInTheDocument();
});
