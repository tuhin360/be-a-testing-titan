export function validateStringNotEmpty(value) {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error("Invalid input - must be a non-empty string.");
  }
}

export function validateNumber(value) {
  if (isNaN(value)) {
    throw new Error("Invalid number.");
  }
}

export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new Error("Invalid email address.");
  }
}

export function validateArrayNotEmpty(array) {
  if (!Array.isArray(array) || array.length === 0) {
    throw new Error("Invalid input - must be a non-empty array.");
  }
}
