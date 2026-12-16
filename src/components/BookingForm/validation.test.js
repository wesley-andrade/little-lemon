import {
  validateDate,
  validateTime,
  validateGuests,
  validateBooking,
} from "./validation";

const TODAY = "2026-12-15";

describe("validateDate", () => {
  test("accepts today and future dates", () => {
    expect(validateDate("2026-12-15", TODAY)).toBe("");
    expect(validateDate("2099-01-01", TODAY)).toBe("");
  });

  test("rejects an empty date and past dates", () => {
    expect(validateDate("", TODAY)).toBe("Please choose a date.");
    expect(validateDate("2026-12-14", TODAY)).toBe(
      "The date cannot be in the past.",
    );
  });
});

describe("validateTime", () => {
  test("accepts a selected time", () => {
    expect(validateTime("18:00")).toBe("");
  });

  test("rejects an empty time", () => {
    expect(validateTime("")).not.toBe("");
  });
});

describe("validateGuests", () => {
  test.each([1, 5, 10, "3"])("accepts %p", (value) => {
    expect(validateGuests(value)).toBe("");
  });

  test.each([0, -1, 11, 2.5, "", "abc"])("rejects %p", (value) => {
    expect(validateGuests(value)).not.toBe("");
  });
});

describe("validateBooking", () => {
  test("returns no errors for valid data", () => {
    const data = { date: "2026-12-20", time: "18:00", guests: 2 };
    expect(validateBooking(data, TODAY)).toEqual({});
  });

  test("returns one error for each invalid field", () => {
    const data = { date: "", time: "", guests: 0 };
    expect(Object.keys(validateBooking(data, TODAY)).sort()).toEqual([
      "date",
      "guests",
      "time",
    ]);
  });
});
