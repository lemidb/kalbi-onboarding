// Stands in for Supabase, Stripe and Chapa. Nothing leaves the browser, and the only thing kept is
// the signed-in email, in this tab.
import { AccountError } from "../accountError.js";
import { ACCOUNTS, CARDS, CODE, KEYS, PHONES } from "./data.js";

const SAVED = "kalbi-demo-account";
const wait = (ms = 700) => new Promise((done) => setTimeout(done, ms));
const PROBLEMS = {
  busy: ["A code was sent recently. Wait a minute, then try again."],
  network: ["We couldn't connect. You haven't been charged. Check your connection, then try again."],
  funds: ["There isn't enough money for this payment. Add some, or pay another way."],
  declined: ["Your bank didn't approve this payment. Try another card, or call your bank.", "number"],
  refused: ["The payment wasn't approved, so nothing was charged. Try again when you're ready."],
  expired: ["This card has expired. Try another one.", "expiry"],
  cvc: ["The security code is wrong. Check it, then try again.", "cvc"],
};
const fail = (name) => {
  throw new AccountError(...PROBLEMS[name]);
};

let account; // { email, pro }
function read() {
  try {
    account ??= JSON.parse(sessionStorage.getItem(SAVED));
  } catch {
    // Storage is blocked: the account lasts until the page closes.
  }
  return account;
}
function save(next) {
  account = next;
  try {
    if (next) sessionStorage.setItem(SAVED, JSON.stringify(next));
    else sessionStorage.removeItem(SAVED);
  } catch {
    // As above.
  }
}
const find = (email) => ACCOUNTS.find((known) => known.email === email);

export const currentEmail = async () => read()?.email ?? "";
export const hasGoogle = async () => true;
export const signOut = async () => save(null);

export async function sendCode(email) {
  await wait();
  const problem = find(email)?.fails;
  if (problem === "network") throw new AccountError("We couldn't reach your account. Check your connection, then try again.");
  if (problem) fail(problem);
  return `No email is sent in the demo. Use the code ${CODE}.`;
}

export async function verifyCode(email, code) {
  await wait();
  if (code !== CODE) throw new AccountError("That code didn't work or has expired. Check it, or ask for a new one.");
  save({ email, pro: Boolean(find(email)?.pro) });
  return email;
}

export async function signInWithGoogle(path) {
  await wait();
  save({ email: ACCOUNTS[0].email, pro: false });
  location.assign(path); // Google also comes back by loading the page again
}

export async function callFunction(name, body) {
  if (!read()) throw new AccountError("Please sign in again to continue.");
  if (name === "desktop-auth-start") {
    await wait();
    const bytes = crypto.getRandomValues(new Uint8Array(32));
    const code = btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
    return { code }; // the right shape, but the app's real server doesn't know it
  }
  if (name === "billing-checkout") {
    if (!KEYS[body.provider]) throw new AccountError("This payment option isn't available right now.");
    return { already_active: account.pro };
  }
  throw new AccountError("That didn't work. Please try again shortly.");
}

function paid() {
  save({ ...account, pro: true });
  return { status: "paid", reference: `DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}` };
}

function checkCard({ number, expiry, cvc }) {
  const card = CARDS.find((known) => known.number === number);
  if (!card) throw new AccountError("Use one of the demo cards. Real cards aren't accepted here.", "number");
  const [month, year] = expiry.split("/").map(Number);
  if (!(month >= 1 && month <= 12) || !year) throw new AccountError("Enter the expiry date as MM / YY.", "expiry");
  if (new Date(2000 + year, month) <= new Date()) fail("expired");
  if (cvc.length !== (number.startsWith("37") ? 4 : 3)) throw new AccountError("Enter the full security code.", "cvc");
  return card.result;
}

function checkPhone({ phone, start }) {
  if (!phone.startsWith(start) || phone.length !== 10) {
    throw new AccountError(`Enter a 10-digit number that starts with ${start}.`, "phone");
  }
  const known = PHONES.find(({ number }) => number.slice(2) === phone.slice(2));
  if (!known) throw new AccountError("Use one of the demo phone numbers.", "phone");
  return known.result;
}

let waiting = ""; // how a payment that needs approval will turn out

/** Starts a payment. Resolves to { status: "paid" | "approve" }, or throws what went wrong. */
export async function pay(details) {
  if (!read()) throw new AccountError("Please sign in again to continue.");
  const result = details.phone === undefined ? checkCard(details) : checkPhone(details);
  await wait(1100);
  if (result === "network" || !navigator.onLine) fail("network");
  if (details.phone !== undefined || result === "approve") {
    waiting = result === "approve" ? "paid" : result;
    return { status: "approve" };
  }
  return result === "paid" ? paid() : fail(result);
}

/** Finishes a payment that needed approval. Resolves to { status: "paid" | "pending" }. */
export async function confirm(approved = true) {
  await wait(1800);
  if (!approved) fail("refused");
  if (waiting === "paid") return paid();
  if (waiting === "pending") {
    waiting = "paid"; // the next check finds it
    return { status: "pending" };
  }
  return fail(waiting);
}
