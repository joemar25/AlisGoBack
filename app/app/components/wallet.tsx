"use client";

import { useEffect, useMemo } from "react";
import {
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import { PhantomWalletAdapter } from "@solana/wallet-adapter-wallets";
import {
  WalletModalProvider,
  WalletMultiButton,
  useWalletModal,
} from "@solana/wallet-adapter-react-ui";
import { clusterApiUrl } from "@solana/web3.js";
import "@solana/wallet-adapter-react-ui/styles.css";

// DEMO: devnet only. Never point this at mainnet; see lib/demo.ts.
const endpoint = clusterApiUrl(WalletAdapterNetwork.Devnet);

function OpenPicker() {
  const { setVisible } = useWalletModal();
  useEffect(() => setVisible(true), [setVisible]);
  return null;
}

export default function Wallet({ openPicker }: { openPicker: boolean }) {
  const wallets = useMemo(() => [new PhantomWalletAdapter()], []);
  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <WalletMultiButton />
          {openPicker && <OpenPicker />}
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}
