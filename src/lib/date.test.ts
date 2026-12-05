import { expect, test } from "vitest";
import { isoToTyped, maskTypedDate, monthGrid, parseTypedDate, toISODate } from "./date";

test("mask inserts dots and drops non-digits", () => {
  expect(maskTypedDate("1")).toBe("1");
  expect(maskTypedDate("100")).toBe("10.0");
  expect(maskTypedDate("10/07/2027xx99")).toBe("10.07.2027");
});

test("parse accepts real dates only", () => {
  expect(parseTypedDate("10.07.2027")).toBe("2027-07-10");
  expect(parseTypedDate("29.02.2028")).toBe("2028-02-29");
  expect(parseTypedDate("31.02.2027")).toBeUndefined();
  expect(parseTypedDate("10.07.20")).toBeUndefined();
  expect(parseTypedDate("10.02.1311")).toBeUndefined();
  expect(parseTypedDate("")).toBeNull();
});

test("iso round-trip and month grid starts on Monday", () => {
  expect(isoToTyped("2027-07-10")).toBe("10.07.2027");
  const grid = monthGrid(new Date(2026, 11, 1)); // Dec 2026 starts on Tuesday
  expect(grid).toHaveLength(42);
  expect(toISODate(grid[0])).toBe("2026-11-30");
  expect(toISODate(grid[1])).toBe("2026-12-01");
});
