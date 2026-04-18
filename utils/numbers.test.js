import { it, expect } from "vitest";
import { cleanNumbers } from "./numbers";

it("should convert string numbers to number array", () => {
  const input = ["1", "2", "3"];

  const result = cleanNumbers(input);

  expect(result).toEqual([1, 2, 3]);
});

it("should throw error for empty string", () => {
  const input = ["1", "", "3"];

  expect(() => cleanNumbers(input)).toThrow("Invalid input");
});

it("should throw error for invalid number", () => {
  const input = ["1", "abc", "3"];

  expect(() => cleanNumbers(input)).toThrow("Invalid number");
});
