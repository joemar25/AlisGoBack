import "./globals.css";
import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import type { ReactNode } from "react";
import { DemoBanner } from "./components/site";
import siargao from "@/static/photos/siargao.jpg";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });

const title = "Alis Go: travel souvenirs from the Philippines";
const description =
  "A sample site: a frontend demo of a travel souvenir marketplace with Phantom wallet connection on Solana devnet.";

export const metadata: Metadata = {
  metadataBase: new URL("https://alis-go.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    images: [siargao.src],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <body>
        <DemoBanner />
        {children}
      </body>
    </html>
  );
}
