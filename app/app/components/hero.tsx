import Image from "next/image";
import Link from "next/link";
import { formatSol, listings } from "../lib/listings";
import map from "@/static/hero/map.png";
import plane from "@/static/hero/plane.png";
import skyline from "@/static/hero/skyline.png";
import { Countdown } from "./countdown";

const find = (id: string) => listings.find((listing) => listing.id === id)!;

/** All motion here is CSS, so the hero is readable before any script loads. */
export function Hero() {
  const mayon = find("cagsawa");
  const donsol = find("donsol");
  return (
    <section className="hero wrap">
      <h1>
        <span className="line">
          Join the{" "}
          <span className="skyline" aria-hidden="true">
            <Image src={skyline} alt="" priority />
          </span>{" "}
          New Travel
        </span>{" "}
        <span className="line line-2">
          Revolution with
          <svg className="orbit" viewBox="0 0 166 88" aria-hidden="true">
            <circle cx="100" cy="44" r="42.5" />
            <ellipse className="orbit-ring" cx="142" cy="44" rx="23" ry="42.5" />
            <path className="orbit-arrow" d="M1 44h98m-4-4 4 4-4 4" />
          </svg>
        </span>{" "}
        <span className="line line-3">
          <span className="world" aria-hidden="true">
            <Image src={map} alt="" priority />
            <Image className="plane" src={plane} alt="" priority />
          </span>{" "}
          AlisGo
        </span>
      </h1>
      <Link
        className="float-card float-left"
        href={`/marketplace?souvenir=${mayon.id}`}
      >
        <span className="photo">
          <Image src={mayon.image} alt="" sizes="300px" priority />
        </span>
        <strong>Mayon Volcano view at Cagsawa Ruins</strong>
        <Countdown hours={mayon.timerHours} />
      </Link>
      <div className="hero-text">
        <p>
          Discover and collect travel-themed souvenirs from around the
          Philippines. From travelers, by travelers, for travelers.
        </p>
        <div className="actions">
          <Link className="button" href="/marketplace">
            Explore Collection
            <svg className="arrow" viewBox="0 0 42 16" aria-hidden="true">
              <path d="M1 8h39m-6-6 6 6-6 6" />
            </svg>
          </Link>
          <a className="button button-plain" href="#how">
            How it works
          </a>
        </div>
      </div>
      <Link
        className="float-card float-right"
        href={`/marketplace?souvenir=${donsol.id}`}
      >
        <span className="photo">
          <Image src={donsol.image} alt="" sizes="300px" priority />
        </span>
        <strong>Donsol Whale Shark Interaction Center</strong>
        <span className="float-bid">
          {formatSol(donsol.price)}
          <span>Bid</span>
        </span>
      </Link>
    </section>
  );
}
