import Image from "next/image";
import Link from "next/link";
import { Hero } from "./components/hero";
import { SiteFooter, SiteHeader } from "./components/site";
import { WalletButton } from "./components/wallet-button";
import { formatSol, listings, type Listing } from "./lib/listings";

const find = (id: string) => listings.find((listing) => listing.id === id)!;
const bicol = ["cagsawa", "donsol", "penafrancia"].map(find);
const beyond = ["chocolate-hills", "boracay", "coron", "magellans-cross"].map(find);

const steps = [
  {
    title: "Browse by island",
    text: "Filter souvenirs from Luzon, Visayas and Mindanao, or sort them by price.",
  },
  {
    title: "Try a practice bid",
    text: "Bids stay on your screen. They are never sent anywhere and disappear when you reload.",
  },
  {
    title: "Connect a wallet, if you like",
    text: "Phantom can connect on Solana’s test network. The demo never asks you to sign or pay.",
  },
];

const questions = [
  {
    question: "Can I buy anything here?",
    answer:
      "No. This is a sample site for showing frontend work and Phantom wallet connection. Every souvenir, price and timer is made up.",
  },
  {
    question: "What is an NFT?",
    answer:
      "A non-fungible token is a unique record on a blockchain. It can point to a digital item, such as a picture, and show which wallet holds it.",
  },
  {
    question: "Do I need a wallet?",
    answer:
      "No. Browsing and practice bids work without one. Connecting Phantom only shows your wallet address in the page header.",
  },
  {
    question: "What does “Alis” mean?",
    answer: "“Alis” is Filipino for “leave” or “depart”. Alis, go: time to travel.",
  },
];

function Sparkle() {
  return (
    <svg className="sparkle" viewBox="0 0 30 30" aria-hidden="true">
      <path d="M.5 15l11.7 2.8L15 29.5l2.8-11.7L29.5 15l-11.7-2.8L15 .5l-2.8 11.7z" />
    </svg>
  );
}

function PlaceCard({ listing, sizes }: { listing: Listing; sizes: string }) {
  return (
    <Link className="card" href={`/marketplace?souvenir=${listing.id}`}>
      <span className="photo">
        <Image src={listing.image} alt="" sizes={sizes} />
      </span>
      <span className="card-text">
        <strong>{listing.title}</strong>
        <span>{listing.place}</span>
        <span className="price">{formatSol(listing.price)}</span>
      </span>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader>
        <nav aria-label="Main">
          <Link href="/marketplace">Marketplace</Link>
          <a href="#places">Places</a>
          <a href="#how">How it works</a>
          <a href="#questions">Questions</a>
        </nav>
        <WalletButton />
      </SiteHeader>
      <main>
        <Hero />

        <section className="wrap section" id="places">
          <h2>
            <Sparkle />
            Start in Bicol
          </h2>
          <p className="lead">Volcano views, whale sharks and an old pilgrimage church.</p>
          <div className="grid grid-3">
            {bicol.map((listing) => (
              <PlaceCard
                key={listing.id}
                listing={listing}
                sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 380px"
              />
            ))}
          </div>
          <h2 className="second">Then keep going</h2>
          <div className="grid grid-4">
            {beyond.map((listing) => (
              <PlaceCard
                key={listing.id}
                listing={listing}
                sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 280px"
              />
            ))}
          </div>
          <Link className="button after-grid" href="/marketplace">
            See all {listings.length} souvenirs
          </Link>
        </section>

        <section className="tint" id="how">
          <div className="wrap section">
            <h2>
            <Sparkle />
            How it works
          </h2>
            <ul className="steps">
              {steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wrap section questions" id="questions">
          <h2>
            <Sparkle />
            Questions
          </h2>
          <div>
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
