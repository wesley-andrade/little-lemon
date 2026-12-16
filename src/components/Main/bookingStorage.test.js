import { STORAGE_KEY, readBookings, saveBookings } from "./bookingStorage";

const booking = {
  date: "2026-12-20",
  time: "18:00",
  guests: 2,
  occasion: "Birthday",
};

beforeEach(() => localStorage.clear());

test("saveBookings writes the bookings to localStorage", () => {
  saveBookings([booking]);
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toEqual([booking]);
});

test("readBookings reads the bookings from localStorage", () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([booking]));
  expect(readBookings()).toEqual([booking]);
});

test("readBookings returns an empty list when nothing valid is saved", () => {
  expect(readBookings()).toEqual([]);
  localStorage.setItem(STORAGE_KEY, "not json");
  expect(readBookings()).toEqual([]);
});

test("saveBookings does not throw when localStorage is unavailable", () => {
  const spy = jest
    .spyOn(Storage.prototype, "setItem")
    .mockImplementation(() => {
      throw new Error("quota exceeded");
    });
  expect(() => saveBookings([booking])).not.toThrow();
  spy.mockRestore();
});
