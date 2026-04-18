import { it, expect, beforeAll, afterAll, beforeEach, afterEach } from "vitest";
import CryptoJS from "crypto-js";
import { encryptMessage, encryptMessagePromise } from "./async";

beforeAll(() => {
    console.log("Before all tests");
});

afterAll(() => {
    console.log("After all tests");
});

beforeEach(() => {
    console.log("Before each test");
});

afterEach(() => {
    console.log("After each test");
});

it("should encrypt a message", async () => {
  const message = "Hello, world!";
  const secretKey = "12345";

  const encryptedData = await new Promise((resolve, reject) => {
    encryptMessage(message, secretKey, (message) => {
      resolve(message);
    });
  });

  expect(encryptedData).toBeDefined();
});

it("should just pass", async () => {
  const message = "Hello, world!";
  const secretKey = "12345";
  const encryptedData = await encryptMessagePromise(message, secretKey);
  expect(encryptedData).toBeDefined();
});

it("should encrypt the message correctly", async () => {
  const message = "Hello, world!";
  const secretKey = "12345";
  const encryptedData = await encryptMessagePromise(message, secretKey);
  expect(encryptedData).toBeDefined();

  const decryptedData = CryptoJS.AES.decrypt(encryptedData, secretKey).toString(
    CryptoJS.enc.Utf8
  );
  expect(decryptedData).toBe(message);
});

