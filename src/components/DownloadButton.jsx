import { useState } from "react";
import { isWindows } from "../lib/platform.js";
import { Windows, Send, Check } from "./icons.jsx";

const SETUP_PATH = "/setup/";

// On Windows: start the download and land on the setup guide.
// Anywhere else a .exe is useless, so the main action is getting the link to a PC.
export default function DownloadButton({ className = "" }) {
  if (isWindows()) {
    return (
      <a className={`button ${className}`} href={`${SETUP_PATH}?get=1`}>
        <Windows /> Download for Windows
      </a>
    );
  }
  return <SendToPc className={className} />;
}

export function SendToPc({ className = "" }) {
  const [state, setState] = useState("idle"); // idle | copied | failed
  const url = `${window.location.origin}${SETUP_PATH}`;

  const send = async () => {
    // Phones get the share sheet; desktops get the clipboard.
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title: "Set up Kalbi", url });
        return;
      } catch (err) {
        if (err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <span className="send-to-pc">
      <button type="button" className={`button ${className}`} onClick={send}>
        {state === "copied" ? <Check /> : <Send />}
        {state === "copied" ? "Link copied" : "Send link to my PC"}
      </button>
      <span className="send-status" role="status">
        {state === "copied" && "Paste it somewhere you can open on your Windows PC."}
        {state === "failed" && <>Copying was blocked. On your PC, open <strong>{url}</strong></>}
      </span>
    </span>
  );
}
