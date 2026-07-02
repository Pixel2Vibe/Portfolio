"use client";

import { useEffect, useState } from "react";

/**
 * Live local clock — mirrors the "My time: 09:12 PM" ticker in the video's
 * top bar. Returns null until mounted to avoid hydration mismatch.
 */
export function useClock(timeZone?: string) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000 * 15);
    return () => clearInterval(id);
  }, [timeZone]);

  return time;
}
