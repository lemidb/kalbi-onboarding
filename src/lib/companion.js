import { CONFIG } from "../config.js";

// Asks the Kalbi app running on this PC for its status. Returns null when it can't be reached.
// The timeout is long because Chrome may pause the request behind a permission prompt.
export async function readCompanion() {
  try {
    const res = await fetch(CONFIG.COMPANION_STATUS_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (data.app !== "Kalbi") return null;
    // Take only what the page shows. The reply also holds the goal text, which we don't need.
    return { focusActive: Boolean(data.focus_active), remaining: Number(data.remaining_seconds) || 0 };
  } catch {
    return null;
  }
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.round(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
