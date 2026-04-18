import { it, expect } from "vitest";
import { User } from "./hook";
import { beforeEach } from "vitest";
import { describe } from "vitest";

const testEmail = "tV8t4@example.com";
let user;

beforeEach(() => {
  user = new User(testEmail);
});

describe("User", () => {
  it("should have an email", () => {
    expect(user).toHaveProperty("email");
  });

  it("should update the email", () => {
    const newTestEmail = "cRlOw@example.com";
    user.updateEmail(newTestEmail);
    expect(user.email).toBe(newTestEmail);
  });
});

it("should store the provided email value", () => {
  expect(user.email).toBe(testEmail);
});

it("should clear the email", () => {
  user.clearEmail();
  expect(user.email).toBe("");
});

it("should still have an email property after clearing the email", () => {
  user.clearEmail();
  expect(user).toHaveProperty("email");
});
