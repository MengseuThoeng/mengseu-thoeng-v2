"use client";

import { useEffect } from "react";
import { cambodiaDay } from "@/lib/day";
import { track } from "@/lib/track";

/** Counts each browser once a day. Only the date is kept, and only in that browser. */
export function VisitCounter() {
  useEffect(() => {
    if (location.pathname.startsWith("/stats")) return;
    try {
      const today = cambodiaDay();
      if (localStorage.getItem("last-visit") === today) return;
      localStorage.setItem("last-visit", today);
    } catch {
      return;
    }
    const from = new URLSearchParams(location.search).get("from") ?? document.referrer;
    track({ type: "visit", from: from.slice(0, 1000) });
  }, []);
  return null;
}
