import { DEMO } from "./config.js";

// Prices, features and payment providers. Edit this file to change the pricing page.
export const TRIAL_DAYS = 14;

export const CURRENCIES = {
  USD: { label: "USD ($)", free: "$0", pro: "$5", note: "Renews each month. Cancel any time." },
  ETB: {
    label: "ETB (Br)",
    free: "0 ETB",
    pro: "300 ETB",
    tag: "Ethiopia Rate",
    note: "Paid month by month. It doesn't renew by itself.",
  },
};

export const FREE_FEATURES = [
  "Focus and break timers, with your own timing if you like",
  "5-minute Micro-Sprints for when starting is the hard part",
  "Off-goal Chrome tabs close after a five-second warning",
  "Streaks, XP and badges",
  "Progress backup, so a reinstall doesn't reset your streak",
];

export const PRO_FEATURES = [
  "Everything in Free",
  "Desktop focus checks for games, chats and other apps",
  "The same five-second warning, and one press to keep an app open",
  "Your choice: minimize the distraction or close it",
];

// Who takes the payment. The names match the billing-checkout function in Supabase.
export const PROVIDERS = { USD: "stripe", ETB: "chapa" };

const OPEN = (import.meta.env.VITE_CHECKOUT_OPEN ?? "").split(",").map((code) => code.trim().toUpperCase());
export const isCheckoutOpen = (currency) => DEMO || OPEN.includes(currency);

export const checkoutUrl = (currency) => `/checkout?plan=pro&currency=${currency}`;
