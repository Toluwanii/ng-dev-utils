import { formatNaira, isValidEmail, formatNumber, capitalize } from "./index.js";

console.log("=== ng-dev-utils tests ===\n");

console.log("formatNaira(1500000):", formatNaira(1500000));
console.log("isValidEmail('hello@example.com'):", isValidEmail("hello@example.com"));
console.log("isValidEmail('bad-email'):", isValidEmail("bad-email"));
console.log("formatNumber(1234567):", formatNumber(1234567));
console.log("capitalize('hello world'):", capitalize("hello world"));

console.log("\nAll tests completed.");
