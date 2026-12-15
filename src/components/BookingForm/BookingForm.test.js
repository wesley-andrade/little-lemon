import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./BookingForm";

test("Renders the BookingForm static text", () => {
  render(<BookingForm availableTimes={["17:00"]} dispatch={() => {}} submitForm={() => {}} />);
  const labelElement = screen.getByText("Choose date");
  expect(labelElement).toBeInTheDocument();
});

test("Submits the form data through submitForm", () => {
  const submitForm = jest.fn();
  render(
    <BookingForm
      availableTimes={["17:00", "18:00"]}
      dispatch={() => {}}
      submitForm={submitForm}
    />
  );
  fireEvent.change(screen.getByLabelText("Choose date"), {
    target: { value: "2026-12-20" },
  });
  fireEvent.click(screen.getByDisplayValue("Make Your reservation"));
  expect(submitForm).toHaveBeenCalledWith({
    date: "2026-12-20",
    time: "17:00",
    guests: 1,
    occasion: "Birthday",
  });
});
