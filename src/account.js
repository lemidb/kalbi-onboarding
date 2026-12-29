// Accounts come from Supabase, or from the stand-in in src/demo until that is connected.
import { DEMO, SUPABASE_KEY, SUPABASE_URL } from "./config.js";

export { AccountError } from "./accountError.js";
export const canSignIn = DEMO || Boolean(SUPABASE_URL && SUPABASE_KEY);

const backend = () => (DEMO ? import("./demo/backend.js") : import("./supabase.js"));
const use = (name) => async (...args) => (await backend())[name](...args);

export const currentEmail = use("currentEmail");
export const sendCode = use("sendCode");
export const verifyCode = use("verifyCode");
export const hasGoogle = use("hasGoogle");
export const signInWithGoogle = use("signInWithGoogle");
export const signOut = use("signOut");
export const callFunction = use("callFunction");
