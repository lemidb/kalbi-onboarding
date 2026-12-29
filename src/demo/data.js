// Everything the demo accepts. None of it is real: no value here works anywhere else.
export const KEYS = { stripe: "demo-stripe-key", chapa: "demo-chapa-key" }; // empty one to see it switched off
export const CODE = "123456";

export const ACCOUNTS = [
  { email: "free@example.com", does: "Free account" },
  { email: "pro@example.com", does: "Already has Pro", pro: true },
  { email: "busy@example.com", does: "Asked for too many codes", fails: "busy" },
  { email: "offline@example.com", does: "No connection", fails: "network" },
];

// The numbers Stripe and Chapa publish for testing. Real card numbers are refused.
export const CARDS = [
  { number: "4242424242424242", does: "Visa, paid", result: "paid" },
  { number: "5555555555554444", does: "Mastercard, paid", result: "paid" },
  { number: "378282246310005", does: "Amex, paid", result: "paid" },
  { number: "4000002760003184", does: "Asks your bank first", result: "approve" },
  { number: "4000000000009995", does: "Not enough money", result: "funds" },
  { number: "4000000000000002", does: "Declined", result: "declined" },
  { number: "4000000000000069", does: "Expired", result: "expired" },
  { number: "4000000000000127", does: "Wrong security code", result: "cvc" },
  { number: "4000000000000119", does: "No connection", result: "network" },
];

// The first is Chapa's own test number. M-Pesa numbers start with 07 instead of 09.
export const PHONES = [
  { number: "0900123456", does: "Paid", result: "paid" },
  { number: "0900000001", does: "Not enough money", result: "funds" },
  { number: "0900000002", does: "Not approved on the phone", result: "refused" },
  { number: "0900000003", does: "No connection", result: "network" },
  { number: "0900000004", does: "Not confirmed yet", result: "pending" },
];
