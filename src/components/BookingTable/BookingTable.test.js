import { render, screen, fireEvent } from "@testing-library/react";
import BookingTable from "./BookingTable";

const bookingData = [
  { date: "2026-12-20", time: "18:00", guests: 2, occasion: "Birthday" },
  { date: "2026-12-21", time: "19:00", guests: 4, occasion: "Anniversary" },
];

test("Renders one table row for each booking", () => {
  render(<BookingTable bookingData={bookingData} onCancel={() => {}} />);
  expect(screen.getAllByRole("row")).toHaveLength(3);
  expect(screen.getByText("Anniversary")).toBeInTheDocument();
});

test("Shows dates in a readable format", () => {
  render(<BookingTable bookingData={bookingData} onCancel={() => {}} />);
  expect(screen.getByText("Dec 20, 2026")).toBeInTheDocument();
});

test("Shows a message when there are no bookings", () => {
  render(<BookingTable bookingData={[]} onCancel={() => {}} />);
  expect(screen.getByText("No bookings yet.")).toBeInTheDocument();
});

test("Cancel button removes the chosen booking", () => {
  const onCancel = jest.fn();
  render(<BookingTable bookingData={bookingData} onCancel={onCancel} />);
  fireEvent.click(
    screen.getByRole("button", {
      name: "Cancel booking on Dec 21, 2026 at 19:00",
    }),
  );
  expect(onCancel).toHaveBeenCalledWith(1);
});
