import { SUPABASE_KEY, SUPABASE_URL } from "./config.js";

export const canSignIn = Boolean(SUPABASE_URL && SUPABASE_KEY);

/** A problem with a message that is safe to show. */
export class AccountError extends Error {}

const TRY_AGAIN = "We couldn't reach your account. Check your connection, then try again.";

// Loaded only on the pages that need it. Reading the session also finishes a Google sign-in.
let client;
async function auth() {
  client ??= import("@supabase/auth-js").then(
    ({ AuthClient }) =>
      new AuthClient({
        url: `${SUPABASE_URL}/auth/v1`,
        headers: { apikey: SUPABASE_KEY },
        storageKey: "kalbi-account",
        flowType: "pkce",
      }),
  );
  return client;
}

export async function currentEmail() {
  const { data } = await (await auth()).getSession();
  return data.session?.user.email ?? "";
}

export async function sendCode(email) {
  const { error } = await (await auth()).signInWithOtp({ email, options: { shouldCreateUser: true } });
  if (error?.status === 429) throw new AccountError("A code was sent recently. Wait a minute, then try again.");
  if (error) throw new AccountError("We couldn't send a code to that address. Check it, then try again.");
}

export async function verifyCode(email, token) {
  const { data, error } = await (await auth()).verifyOtp({ email, token, type: "email" });
  if (error) throw new AccountError("That code didn't work or has expired. Check it, or ask for a new one.");
  return data.user.email;
}

/** Whether Google sign-in is switched on in Supabase. */
export async function hasGoogle() {
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: SUPABASE_KEY } });
    return res.ok && Boolean((await res.json()).external?.google);
  } catch {
    return false;
  }
}

/** Leaves for Google, then comes back to `path` signed in. */
export async function signInWithGoogle(path) {
  const { error } = await (await auth()).signInWithOAuth({
    provider: "google",
    options: { redirectTo: location.origin + path, queryParams: { prompt: "select_account" } },
  });
  if (error) throw new AccountError(TRY_AGAIN);
}

export async function signOut() {
  await (await auth()).signOut({ scope: "local" }); // leaves the desktop app signed in
}

/** Calls a Supabase Edge Function as the signed-in person. */
export async function callFunction(name, body) {
  const { data } = await (await auth()).getSession();
  if (!data.session) throw new AccountError("Please sign in again to continue.");
  let res;
  let reply = {};
  try {
    res = await fetch(`${SUPABASE_URL}/functions/v1/${name}`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${data.session.access_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    reply = await res.json();
  } catch {
    if (!res) throw new AccountError(TRY_AGAIN);
  }
  if (!res.ok) throw new AccountError(reply?.error || "That didn't work. Please try again shortly.");
  return reply;
}
