"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

export default function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: site.timezone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  const city = site.location.split(",")[0];

  return (
    <div className="clock label" aria-label={`Local time in ${city}`}>
      <span>{city}</span>
      <time suppressHydrationWarning>{time ?? "--:--"}</time>
    </div>
  );
}
