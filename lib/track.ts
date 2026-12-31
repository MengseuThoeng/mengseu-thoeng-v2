export type StatEvent = { type: "visit"; from: string } | { type: "click"; project: string } | { type: "message" };

/** Counts something for the stats page. It never slows down or breaks the site. */
export function track(event: StatEvent) {
  navigator.sendBeacon?.("/api/track", JSON.stringify(event));
}
