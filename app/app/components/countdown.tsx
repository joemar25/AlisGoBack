"use client";

import { useSyncExternalStore } from "react";

function everySecond(notify: () => void) {
  const timer = window.setInterval(notify, 1000);
  return () => window.clearInterval(timer);
}
const now = () => Math.floor(Date.now() / 1000);
const two = (value: number) => String(value).padStart(2, "0");

/**
 * DEMO: a sample timer. It restarts after about `hours`, so it always moves and no
 * auction ever ends.
 */
export function Countdown({ hours }: { hours: number }) {
  const seconds = useSyncExternalStore(everySecond, now, () => null);
  let parts = ["--", "--", "--", "--"];
  if (seconds !== null) {
    // The extra seconds keep timers from ticking in step with each other.
    const cycle = hours * (3600 + 37);
    const left = cycle - (seconds % cycle);
    parts = [
      two(Math.floor(left / 86400)),
      two(Math.floor(left / 3600) % 24),
      two(Math.floor(left / 60) % 60),
      two(left % 60),
    ];
  }
  return (
    <span className="countdown" role="timer" aria-label="Sample auction timer">
      {parts.map((part, index) => (
        <span key={index}>
          {part}
          <small>{["d", "h", "m", "s"][index]}</small>
        </span>
      ))}
    </span>
  );
}
