// Single place for the outward links. Update RELEASE_TAG when you cut a new build.
export const RELEASE_TAG = "v0.1.1";

const REPO = "lemidb/kalbi-onboarding";
const WINDOWS_EXE_NAME = "Kalbi-Windows-x64.exe";

export const CONFIG = Object.freeze({
  CHROME_WEB_STORE_URL:
    "https://chromewebstore.google.com/detail/jdajgephfadpjjmgpcebefokkkmbhnnf?utm_source=item-share-cb",
  // Portable Windows app (single .exe). Uploaded as a GitHub Release asset.
  WINDOWS_EXE_NAME,
  WINDOWS_EXE_URL: `https://github.com/${REPO}/releases/download/${RELEASE_TAG}/${WINDOWS_EXE_NAME}`,
  // Asked before a download starts, so a missing build shows a message instead of a 404.
  RELEASE_API_URL: `https://api.github.com/repos/${REPO}/releases/tags/${RELEASE_TAG}`,
  RELEASES_URL: `https://github.com/${REPO}/releases`,
  FEEDBACK_URL: `https://github.com/${REPO}/releases`,
  // The desktop app's own local endpoint. Requests to it never leave the PC.
  COMPANION_STATUS_URL: "http://127.0.0.1:8765/status",
  VERSION: "0.1.1",
});
