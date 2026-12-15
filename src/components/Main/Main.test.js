import { initializeTimes, updateTimes } from "./Main";

beforeEach(() => {
  global.fetchAPI = jest.fn(() => ["17:00", "18:30"]);
});

test("initializeTimes returns the times fetched for today", () => {
  expect(initializeTimes()).toEqual(["17:00", "18:30"]);
  const date = global.fetchAPI.mock.calls[0][0];
  expect(date.toDateString()).toBe(new Date().toDateString());
});

test("updateTimes fetches the times for the selected date", () => {
  const action = { type: "date_changed", date: "2026-12-20" };
  expect(updateTimes(["17:00"], action)).toEqual(["17:00", "18:30"]);
  const date = global.fetchAPI.mock.calls[0][0];
  expect(date.getFullYear()).toBe(2026);
  expect(date.getMonth()).toBe(11);
  expect(date.getDate()).toBe(20);
});

test("updateTimes keeps the state for unknown actions", () => {
  const state = ["17:00"];
  expect(updateTimes(state, { type: "other" })).toBe(state);
});
