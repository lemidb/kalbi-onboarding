import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const isWindows = () =>
  navigator.userAgentData?.platform
    ? navigator.userAgentData.platform === "Windows"
    : /Windows NT/.test(navigator.userAgent);

// The prerendered page assumes Windows, then corrects itself in the browser.
export const useIsWindows = () => useSyncExternalStore(subscribe, isWindows, () => true);
