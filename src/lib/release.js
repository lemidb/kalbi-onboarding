import { CONFIG } from "../config.js";

// Resolves to "ready", "missing" or "unknown". Only a definite answer from GitHub counts
// as missing; if we can't reach the API, the download is still worth trying.
export async function checkRelease() {
  try {
    const res = await fetch(CONFIG.RELEASE_API_URL, { signal: AbortSignal.timeout(3000) });
    if (res.status === 404) return "missing";
    if (!res.ok) return "unknown";
    const { assets = [] } = await res.json();
    return assets.some((a) => a.name === CONFIG.WINDOWS_EXE_NAME) ? "ready" : "missing";
  } catch {
    return "unknown";
  }
}
