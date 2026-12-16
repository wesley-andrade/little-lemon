import { formatDate } from "./formatDate";

test("formats an ISO date as a readable date", () => {
  expect(formatDate("2026-12-20")).toBe("Dec 20, 2026");
  expect(formatDate("2026-01-05")).toBe("Jan 5, 2026");
});
