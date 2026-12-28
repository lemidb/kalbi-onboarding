import { createContext, use, useState } from "react";
import { track } from "@vercel/analytics";
import { APP_URL, EXTENSION_URL } from "../config.js";
import { useIsWindows } from "../usePlatform.js";

/* Called with "app" or "ext" when someone takes either download. */
export const GetContext = createContext(() => {});

const WindowsIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M2 2h7.4v7.4H2V2Zm8.6 0H18v7.4h-7.4V2ZM2 10.6h7.4V18H2v-7.4Zm8.6 0H18V18h-7.4v-7.4Z" />
  </svg>
);

const ChromeIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <circle cx="10" cy="10" r="8" />
    <circle cx="10" cy="10" r="3.2" />
    <path d="M10 6.800h7.300M7.200 11.600 3.600 5.300M12.800 11.600 9.200 17.900" />
  </svg>
);

export function AppButton({ quiet, children = "Download for Windows" }) {
  const onGet = use(GetContext);
  return (
    <a className={quiet ? "button quiet" : "button"} href={APP_URL} onClick={() => onGet("app")}>
      <WindowsIcon /> <span>{children}</span>
    </a>
  );
}

export function ExtensionButton({ children = "Add to Chrome" }) {
  const onGet = use(GetContext);
  return (
    <a className="button quiet" href={EXTENSION_URL} target="_blank" rel="noreferrer" onClick={() => onGet("ext")}>
      <ChromeIcon /> <span>{children}</span>
    </a>
  );
}

/* A .exe is no use on a phone or a Mac: offer to send the link to a PC instead. */
function SendLink() {
  const [note, setNote] = useState("");

  const send = async () => {
    track("send_link");
    const url = location.href.split("#")[0];
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      try {
        return await navigator.share({ title: "Kalbi for Windows", url });
      } catch (err) {
        if (err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setNote("Link copied. Open it on your Windows PC.");
    } catch {
      setNote(`Copying was blocked. On your PC, open ${url}`);
    }
  };

  return (
    <>
      <button type="button" className="button" onClick={send}>Send link to my PC</button>
      <span className="send-status" role="status">{note}</span>
    </>
  );
}

export default function GetButtons({ extension = true }) {
  const windows = useIsWindows();
  return (
    <div className="get">
      {windows ? (
        <>
          <AppButton />
          {extension && <ExtensionButton />}
        </>
      ) : (
        <SendLink />
      )}
    </div>
  );
}
