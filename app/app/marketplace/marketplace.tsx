"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Countdown } from "../components/countdown";
import { SiteHeader } from "../components/site";
import { WalletButton } from "../components/wallet-button";
import { formatSol, islands, listings, type Island } from "../lib/listings";

const step = 0.05;
const round = (amount: number) => Math.round(amount * 100) / 100;
type Filter = "All" | Island | "My bids";
type Sort = "featured" | "low" | "high";

export default function Marketplace({ initialId }: { initialId: string | null }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [sort, setSort] = useState<Sort>("featured");
  const [bids, setBids] = useState<Record<string, number>>({});
  const [openId, setOpenId] = useState(initialId);
  const [message, setMessage] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);

  const open = listings.find(({ id }) => id === openId);
  const priceOf = (id: string, price: number) => bids[id] ?? price;

  useEffect(() => {
    if (openId && !dialog.current?.open) dialog.current?.showModal();
  }, [openId]);

  const shown = listings.filter(
    ({ id, island }) =>
      filter === "All" || (filter === "My bids" ? id in bids : island === filter),
  );
  if (sort !== "featured")
    shown.sort(
      (a, b) =>
        (priceOf(a.id, a.price) - priceOf(b.id, b.price)) *
        (sort === "low" ? 1 : -1),
    );

  const lowest = open ? round(priceOf(open.id, open.price) + step) : 0;

  /** DEMO: a bid only changes this page. Nothing is sent or signed. */
  function placeBid(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!open) return;
    const amount = round(Number(new FormData(event.currentTarget).get("bid")));
    if (!(amount >= lowest)) return;
    setBids((now) => ({ ...now, [open.id]: amount }));
    setMessage(`Practice bid placed: ${formatSol(amount)} on ${open.title}.`);
    dialog.current?.close();
  }

  const filters: Filter[] = ["All", ...islands, "My bids"];

  return (
    <>
      <SiteHeader>
        <WalletButton />
      </SiteHeader>
      <main className="wrap market">
        <h1>Marketplace</h1>
        <p className="lead">Pick a souvenir and try a practice bid.</p>
        <div className="toolbar">
          <div className="filters" role="group" aria-label="Show souvenirs from">
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
              >
                {name}
                {name === "My bids" && ` (${Object.keys(bids).length})`}
              </button>
            ))}
          </div>
          <label className="sort">
            Sort by
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as Sort)}
            >
              <option value="featured">Featured</option>
              <option value="low">Lowest price</option>
              <option value="high">Highest price</option>
            </select>
          </label>
        </div>
        <p className="status" role="status">
          {message}
        </p>
        {shown.length ? (
          <div className="grid grid-3">
            {shown.map((listing) => (
              <button
                key={listing.id}
                type="button"
                className="card"
                onClick={() => setOpenId(listing.id)}
              >
                <span className="photo">
                  <Image
                    src={listing.image}
                    alt=""
                    sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 380px"
                  />
                  <Countdown hours={listing.timerHours} />
                </span>
                <span className="card-text">
                  <strong>{listing.title}</strong>
                  <span>{listing.place}</span>
                  <span className="price">
                    {formatSol(priceOf(listing.id, listing.price))}
                    {listing.id in bids && <small>Your bid</small>}
                  </span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="empty">
            <p>No practice bids yet. Pick a souvenir and try one.</p>
            <button
              type="button"
              className="button"
              onClick={() => setFilter("All")}
            >
              Show all souvenirs
            </button>
          </div>
        )}
      </main>
      <dialog
        ref={dialog}
        className="detail"
        aria-labelledby="detail-title"
        onClose={() => setOpenId(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {open && (
          <div className="detail-body">
            <span className="photo">
              <Image
                src={open.image}
                alt={open.description}
                sizes="(max-width: 720px) 100vw, 360px"
              />
            </span>
            <div>
              <h2 id="detail-title">{open.title}</h2>
              <p className="muted">{open.place}</p>
              <p>{open.description}</p>
              <p className="current">
                {open.id in bids ? "Your bid" : "Sample price"}
                <strong>{formatSol(priceOf(open.id, open.price))}</strong>
              </p>
              <form onSubmit={placeBid}>
                <label htmlFor="bid">Your practice bid, in SOL</label>
                <div className="bid-row">
                  <input
                    key={lowest}
                    id="bid"
                    name="bid"
                    type="number"
                    inputMode="decimal"
                    min={lowest}
                    max={1000}
                    step="0.01"
                    defaultValue={lowest.toFixed(2)}
                    aria-describedby="bid-help"
                    required
                  />
                  <button type="submit" className="button">
                    Place bid
                  </button>
                </div>
                <p id="bid-help" className="muted">
                  At least {formatSol(lowest)}. No wallet needed, and nothing is
                  charged.
                </p>
              </form>
              <button
                type="button"
                className="close"
                onClick={() => dialog.current?.close()}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
