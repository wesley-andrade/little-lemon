import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./BookingForm";

const FUTURE_DATE = "2099-12-20";

const setup = (submitForm = jest.fn()) => {
  render(
    <BookingForm
      availableTimes={["17:00", "18:00"]}
      dispatch={() => {}}
      submitForm={submitForm}
    />,
  );
  return {
    submitForm,
    button: screen.getByRole("button", { name: "Make Your reservation" }),
    date: screen.getByLabelText("Choose date"),
    guests: screen.getByLabelText("Number of guests"),
  };
};

test("Renders the BookingForm static text", () => {
  setup();
  expect(screen.getByText("Choose date")).toBeInTheDocument();
});

describe("HTML5 validation attributes", () => {
  test("date input is required, of type date and blocks past dates", () => {
    const { date } = setup();
    expect(date).toBeRequired();
    expect(date).toHaveAttribute("type", "date");
    expect(date).toHaveAttribute("min", new Date().toLocaleDateString("en-CA"));
  });

  test("time select is required", () => {
    setup();
    expect(screen.getByLabelText("Choose time")).toBeRequired();
  });

  test("guests input is a required whole number from 1 to 10", () => {
    const { guests } = setup();
    expect(guests).toBeRequired();
    expect(guests).toHaveAttribute("type", "number");
    expect(guests).toHaveAttribute("min", "1");
    expect(guests).toHaveAttribute("max", "10");
    expect(guests).toHaveAttribute("step", "1");
  });

  test("occasion select is required", () => {
    setup();
    expect(screen.getByLabelText("Occasion")).toBeRequired();
  });
});

test("The date starts as today and the form starts valid", () => {
  const { button, date } = setup();
  expect(date).toHaveValue(new Date().toLocaleDateString("en-CA"));
  expect(button).toBeEnabled();
});

test("Submit button is disabled when a required field is cleared", () => {
  const { button, date } = setup();
  fireEvent.change(date, { target: { value: "" } });
  expect(button).toBeDisabled();
  expect(screen.getByText("Please choose a date.")).toBeInTheDocument();
  fireEvent.change(date, { target: { value: FUTURE_DATE } });
  expect(button).toBeEnabled();
});

test("Disables the button for invalid guests or a past date", () => {
  const { button, date, guests } = setup();
  fireEvent.change(date, { target: { value: FUTURE_DATE } });

  fireEvent.change(guests, { target: { value: "0" } });
  expect(button).toBeDisabled();
  expect(
    screen.getByText("Enter a whole number from 1 to 10."),
  ).toBeInTheDocument();

  fireEvent.change(guests, { target: { value: "11" } });
  expect(button).toBeDisabled();

  fireEvent.change(guests, { target: { value: "2" } });
  expect(button).toBeEnabled();

  fireEvent.change(date, { target: { value: "2000-01-01" } });
  expect(button).toBeDisabled();
  expect(
    screen.getByText("The date cannot be in the past."),
  ).toBeInTheDocument();
});

test("Submits the form data through submitForm when valid", () => {
  const { submitForm, button, date } = setup();
  fireEvent.change(date, { target: { value: FUTURE_DATE } });
  fireEvent.click(button);
  expect(submitForm).toHaveBeenCalledWith({
    date: FUTURE_DATE,
    time: "17:00",
    guests: 1,
    occasion: "Birthday",
  });
});

test("each label is tied to its field through htmlFor/id", () => {
  setup();
  const fields = [
    ["Choose date", "res-date"],
    ["Choose time", "res-time"],
    ["Number of guests", "guests"],
    ["Occasion", "occasion"],
  ];
  fields.forEach(([text, id]) => {
    expect(screen.getByText(text)).toHaveAttribute("for", id);
    expect(screen.getByLabelText(text)).toHaveAttribute("id", id);
  });
});

test("the form and error messages are exposed to assistive technology", () => {
  const { guests } = setup();
  expect(screen.getByRole("form")).toHaveAttribute("aria-label", "On Click");
  fireEvent.change(guests, { target: { value: "0" } });
  expect(guests).toHaveAttribute("aria-invalid", "true");
  expect(guests).toHaveAttribute(
    "aria-describedby",
    "guests-hint guests-error",
  );
  expect(document.getElementById("guests-error")).toHaveTextContent(
    "Enter a whole number from 1 to 10.",
  );
});
