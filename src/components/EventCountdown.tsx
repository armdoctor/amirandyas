"use client";

import { useEffect, useState } from "react";

export function EventCountdown({ startsAt, eventName }: { startsAt: string; eventName: string }) {
  // Keep the server and first client render identical; start the clock on mount.
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const endpoint = new Date(startsAt).getTime();
    function update() {
      const seconds = Math.max(0, Math.ceil((endpoint - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds === 0) window.clearInterval(interval);
    }
    const interval = window.setInterval(update, 1000);
    update();
    return () => window.clearInterval(interval);
  }, [startsAt]);

  const units = [
    { label: "Days", value: remaining === null ? null : Math.floor(remaining / 86400) },
    { label: "Hours", value: remaining === null ? null : Math.floor((remaining % 86400) / 3600) },
    { label: "Minutes", value: remaining === null ? null : Math.floor((remaining % 3600) / 60) },
    { label: "Seconds", value: remaining === null ? null : remaining % 60 },
  ];

  return (
    <div className="mx-auto mt-12 max-w-md text-center sm:mt-14">
      <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
        {remaining === 0 ? "The celebration has begun" : "Counting down to our celebration"}
      </p>
      <div
        role="timer"
        aria-label={`Countdown to ${eventName}`}
        aria-live="off"
        className="mt-6 grid grid-cols-4 divide-x divide-sand-300"
      >
        {units.map(({ label, value }) => (
          <div key={label} className="px-1 sm:px-3">
            <span className="block font-serif text-4xl leading-none tabular-nums text-ink sm:text-5xl">
              {value === null ? "—" : String(value).padStart(2, "0")}
            </span>
            <span className="mt-3 block text-[9px] uppercase tracking-[0.15em] text-gold sm:text-[10px] sm:tracking-[0.2em]">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
