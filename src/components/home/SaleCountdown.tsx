"use client";

import { useSyncExternalStore } from "react";

// Live "deal ends in" countdown for the On Sale section: Days / Hours / Mins / Secs tiles.
// Renders "--" on the server and ticks once a second in the browser.

const subscribe = (onTick: () => void) => {
  const timer = setInterval(onTick, 1000);
  return () => clearInterval(timer);
};
const nowSeconds = () => Math.floor(Date.now() / 1000);
const noTime = () => null;

const pad = (n: number) => String(n).padStart(2, "0");

export default function SaleCountdown({ endsAt }: { endsAt: string }) {
  const now = useSyncExternalStore(subscribe, nowSeconds, noTime);
  const end = new Date(endsAt);
  const left = now === null ? null : Math.max(0, Math.floor(end.getTime() / 1000) - now);
  const closed = left === 0;

  const units = [
    { label: "Days", value: left === null ? null : Math.floor(left / 86400) },
    { label: "Hours", value: left === null ? null : Math.floor((left % 86400) / 3600) },
    { label: "Mins", value: left === null ? null : Math.floor((left % 3600) / 60) },
    { label: "Secs", value: left === null ? null : left % 60 },
  ];

  const endLabel = end.toLocaleString("en-GB", {
    timeZone: "Asia/Thimphu",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <div>
      <p className="eyebrow mb-3 flex items-center gap-2">
        <span className={`h-1.5 w-1.5 rounded-full ${closed ? "bg-muted" : "animate-pulse bg-accent"}`} aria-hidden="true" />
        {closed ? "This deal has closed" : "Deal ends in"}
      </p>

      <div className="flex gap-1.5" aria-hidden="true">
        {units.map((u, i) => {
          const last = i === units.length - 1;
          return (
            <div
              key={u.label}
              className={`flex w-[62px] flex-col items-center py-3 sm:w-[70px] ${
                last && !closed ? "bg-accent text-white" : "bg-card text-black"
              }`}
            >
              <span className="t-h4 font-medium tabular-nums">{u.value === null ? "--" : pad(u.value)}</span>
              <span className={`uppercase tracking-[0.5px] mt-1.5 text-[9px] ${last && !closed ? "text-white/80" : "text-muted"}`}>
                {u.label}
              </span>
            </div>
          );
        })}
      </div>

      <p className="uppercase mt-3 text-[10px] text-muted">
        <span className="sr-only">{closed ? "Sale closed on " : "Sale prices end "}</span>
        {closed ? "Ended" : "Until"} {endLabel} (BTT)
      </p>
    </div>
  );
}
