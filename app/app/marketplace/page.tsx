import type { Metadata } from "next";
import { SiteFooter } from "../components/site";
import { listings } from "../lib/listings";
import Marketplace from "./marketplace";

export const metadata: Metadata = {
  title: "Marketplace | Alis Go",
  description:
    "Browse sample travel souvenirs from the Philippines and try a practice bid.",
};

export default function Page({
  searchParams,
}: {
  searchParams: { souvenir?: string | string[] };
}) {
  const wanted = listings.find(({ id }) => id === searchParams.souvenir);
  return (
    <>
      <Marketplace initialId={wanted?.id ?? null} />
      <SiteFooter />
    </>
  );
}
