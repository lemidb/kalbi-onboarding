import { useLayoutEffect, useRef, useState } from "react";
import { CURRENCIES } from "./plans.js";

const SAVED = "kalbi-currency";

function savedCurrency() {
  try {
    const value = localStorage.getItem(SAVED);
    return Object.hasOwn(CURRENCIES, value) ? value : null;
  } catch {
    return null; // storage is blocked
  }
}

function looksEthiopian() {
  if (Intl.DateTimeFormat().resolvedOptions().timeZone === "Africa/Addis_Ababa") return true;
  // maximize() adds the usual region, so plain "am" (Amharic) counts too.
  return navigator.languages.some((tag) => {
    try {
      return new Intl.Locale(tag).maximize().region === "ET";
    } catch {
      return false;
    }
  });
}

async function countryFromIp() {
  try {
    const res = await fetch("/api/country");
    return res.ok ? (await res.json()).country : "";
  } catch {
    return "";
  }
}

/* ETB for visitors in Ethiopia, USD for everyone else, until someone picks for themselves. */
export function useCurrency() {
  const [currency, setCurrency] = useState("USD");
  const picked = useRef(false);

  useLayoutEffect(() => {
    const saved = savedCurrency();
    if (saved) return setCurrency(saved);
    if (looksEthiopian()) return setCurrency("ETB");
    countryFromIp().then((country) => {
      if (country === "ET" && !picked.current) setCurrency("ETB");
    });
  }, []);

  const pick = (next) => {
    picked.current = true;
    setCurrency(next);
    try {
      localStorage.setItem(SAVED, next);
    } catch {
      // Storage is blocked: the choice still holds for this visit.
    }
  };

  return [currency, pick];
}
