import { useEffect, useState } from "react";
import { canSignIn, currentEmail, signOut } from "./account.js";

/* The signed-in email: null while checking, "" when signed out. */
export function useAccount() {
  const [email, setEmail] = useState(canSignIn ? null : "");

  useEffect(() => {
    if (!canSignIn) return;
    let live = true;
    currentEmail()
      .catch(() => "")
      .then((found) => live && setEmail(found));
    return () => {
      live = false;
    };
  }, []);

  const leave = async () => {
    await signOut().catch(() => {});
    setEmail("");
  };

  return { email, setEmail, leave };
}
