// Kalbi only runs on Windows, so all we need to know is "Windows PC or not".
export function isWindows() {
  const platform = navigator.userAgentData?.platform;
  if (platform) return platform === "Windows";
  return /Windows NT/.test(navigator.userAgent);
}

export function isChrome() {
  const brands = navigator.userAgentData?.brands;
  if (brands) return brands.some((b) => b.brand === "Google Chrome");
  return /Chrome\//.test(navigator.userAgent) && !/Edg\/|OPR\//.test(navigator.userAgent);
}
