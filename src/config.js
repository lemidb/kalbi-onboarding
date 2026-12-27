// Single place for the outward links. Update RELEASE_TAG when you cut a new build.
export const RELEASE_TAG = "v0.1.1";

export const CONFIG = Object.freeze({
  CHROME_WEB_STORE_URL:
    "https://chromewebstore.google.com/detail/jdajgephfadpjjmgpcebefokkkmbhnnf?utm_source=item-share-cb",
  // Portable Windows app (single .exe). Uploaded as a GitHub Release asset.
  WINDOWS_EXE_URL: `https://github.com/lemidb/kalbi-onboarding/releases/download/${RELEASE_TAG}/Kalbi-Windows-x64.exe`,
  FEEDBACK_URL: "https://github.com/lemidb/kalbi-onboarding/releases",
  VERSION: "0.1.1",
});
