/**
 * ng-dev-utils
 * Practical utilities for everyday developer work
 */

/**
 * Format a number as Nigerian Naira
 * @param {number} amount
 * @returns {string}
 * @example
 * formatNaira(1500000) // "₦1,500,000"
 */
export function formatNaira(amount) {
  if (typeof amount !== "number" || isNaN(amount)) {
    throw new Error("Amount must be a valid number");
  }
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Basic email validation
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  if (typeof email !== "string") return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/**
 * Format any number with thousand separators
 * @param {number} num
 * @returns {string}
 */
export function formatNumber(num) {
  if (typeof num !== "number" || isNaN(num)) {
    throw new Error("Input must be a valid number");
  }
  return new Intl.NumberFormat("en-US").format(num);
}

/**
 * Capitalize the first letter of a string
 * @param {string} str
 * @returns {string}
 */
export function capitalize(str) {
  if (typeof str !== "string" || str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}
