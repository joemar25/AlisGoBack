"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const loading = () => <span className="wallet-loading">Loading Phantom…</span>;
const Wallet = dynamic(() => import("./wallet"), { ssr: false, loading });

/**
 * DEMO: connects a Phantom wallet on devnet to show the interaction. The wallet
 * code is far larger than the page, so it loads only when someone asks for it
 * or has connected before.
 */
export function WalletButton() {
  const [state, setState] = useState<"idle" | "asked" | "returning">("idle");

  useEffect(() => {
    try {
      if (localStorage.getItem("walletName")) setState("returning");
    } catch {
      // Blocked storage only means the wallet is not remembered.
    }
  }, []);

  if (state !== "idle") return <Wallet openPicker={state === "asked"} />;
  return (
    <button
      type="button"
      className="button button-small"
      onClick={() => setState("asked")}
    >
      Connect Phantom
    </button>
  );
}
