// Shown in the footer. Change it with each release.
export const VERSION = "0.1.1";

// vercel.json sends this to the latest GitHub release. To host the .exe elsewhere, change it there.
export const APP_URL = "/download";
export const EXTENSION_URL =
  "https://chromewebstore.google.com/detail/jdajgephfadpjjmgpcebefokkkmbhnnf?utm_source=item-share-cb";
export const FEEDBACK_URL = "https://github.com/lemidb/kalbi-onboarding/releases";

export const COMPANY = { name: "Neomoti", url: "https://www.neomoti.com/" };

// Sign-in stays off until both are set. See .env.example.
export const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL ?? "").trim().replace(/\/+$/, "");
export const SUPABASE_KEY = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? "").trim();
