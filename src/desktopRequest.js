// The desktop app starts sign-in at /auth/desktop?state=...&code_challenge=... Google's page drops
// those values, so they are kept in this tab until sign-in is done.
const SAVED = "kalbi-desktop-request";
const STATE = /^[A-Za-z0-9_-]{32,128}$/;
const CHALLENGE = /^[A-Za-z0-9_-]{43}$/; // a base64url SHA-256

const valid = (request) =>
  STATE.test(request?.state ?? "") && CHALLENGE.test(request?.challenge ?? "") ? request : null;

export function readRequest() {
  const query = new URLSearchParams(location.search);
  if (query.has("state") || query.has("code_challenge")) {
    const request = valid({ state: query.get("state"), challenge: query.get("code_challenge") });
    try {
      if (request) sessionStorage.setItem(SAVED, JSON.stringify(request));
      else sessionStorage.removeItem(SAVED);
    } catch {
      // Storage is blocked: email sign-in still works, because it never leaves this page.
    }
    return request;
  }
  try {
    return valid(JSON.parse(sessionStorage.getItem(SAVED)));
  } catch {
    return null;
  }
}

/** The link that hands a one-time code to the app. It never carries a session. */
export const appLink = (code, state) => `kalbi://auth/callback?${new URLSearchParams({ code, state })}`;
