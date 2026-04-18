import { it, expect } from "vitest";
import { validateArrayNotEmpty, validateEmail } from "./validation";
import { describe } from "vitest";

describe("validateEmail()", () => {
  it("should validate a correct email address", () => {
    const email = "tV8t4@example.com";
    const resultFn = () => validateEmail(email);
    expect(resultFn).not.toThrow();
  });

  it("should throw an error for an invalid email address", () => {
    const email = "invalid-email";
    const resultFn = () => validateEmail(email);
    expect(resultFn).toThrow("Invalid email address.");
  });

  it("should throw an error for an empty email address", () => {
    const email = "";
    const resultFn = () => validateEmail(email);
    expect(resultFn).toThrow("Invalid email address.");
  });

  it("should throw an error for a null email address", () => {
    const email = null;
    const resultFn = () => validateEmail(email);
    expect(resultFn).toThrow("Invalid email address.");
  });

  it("should throw an error for an undefined email address", () => {
    const email = undefined;
    const resultFn = () => validateEmail(email);
    expect(resultFn).toThrow("Invalid email address.");
  });
});

describe("validateArrayNotEmpty()", () => {
  it("should validate a non-empty array", () => {
    const array = [1, 3, 5];
    const resultFn = () => validateArrayNotEmpty(array);
    expect(resultFn).not.toThrow();
  });

  it("should throw an error for an empty array", () => {
    const array = [];
    const resultFn = () => validateArrayNotEmpty(array);
    expect(resultFn).toThrow("Invalid input - must be a non-empty array.");
  });

  it("should throw an error for a null array", () => {
    const array = null;
    const resultFn = () => validateArrayNotEmpty(array);
    expect(resultFn).toThrow("Invalid input - must be a non-empty array.");
  });

  it("should throw an error for an undefined array", () => {
    const array = undefined;
    const resultFn = () => validateArrayNotEmpty(array);
    expect(resultFn).toThrow("Invalid input - must be a non-empty array.");
  });

  it("should throw an error for a non-array input", () => {
    const array = "not an array";
    const resultFn = () => validateArrayNotEmpty(array);
    expect(resultFn).toThrow("Invalid input - must be a non-empty array.");
  });
});
