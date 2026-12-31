"use client";

import { useState, type KeyboardEvent, type PointerEvent } from "react";

type Day = { date: string; count: number };

const day = (date: string) => new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/** The first round number that fits the highest day and can be halved. */
function roundTop(highest: number) {
  for (let size = 1; ; size *= 10) for (const step of [4, 6, 10, 20]) if (step * size >= highest) return step * size;
}

export function VisitorsChart({ days }: { days: Day[] }) {
  const [active, setActive] = useState<number | null>(null);
  const last = days.length - 1;
  const top = roundTop(Math.max(...days.map((d) => d.count)));
  const x = (i: number) => (i / last) * 100;
  const y = (count: number) => 100 - (count / top) * 100;
  const points = days.map((d, i) => `${x(i)},${y(d.count)}`).join(" ");
  const labels = [0, 1, 2, 3, 4].map((n) => Math.round((n * last) / 4));

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setActive(Math.max(0, Math.min(last, Math.round(((e.clientX - box.left) / box.width) * last))));
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setActive((i) => Math.max(0, Math.min(last, (i ?? last) + step)));
  };

  return (
    <div className="text-sm text-muted-foreground">
      <div className="ml-9 pt-2">
        <div
          tabIndex={0}
          role="group"
          aria-label="Visitors per day. Use the left and right arrow keys to read each day."
          onPointerMove={onPointerMove}
          onPointerLeave={() => setActive(null)}
          onFocus={() => setActive((i) => i ?? last)}
          onBlur={() => setActive(null)}
          onKeyDown={onKeyDown}
          className="relative h-56 touch-pan-y rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background"
        >
          {[top, top / 2, 0].map((tick) => (
            <div key={tick} className="absolute inset-x-0 border-t border-border" style={{ top: `${y(tick)}%` }}>
              <span className="absolute right-full mr-2.5 -translate-y-1/2">{tick.toLocaleString("en-US")}</span>
            </div>
          ))}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full overflow-visible text-chart-1">
            <polygon points={`0,100 ${points} 100,100`} fill="currentColor" opacity=".1" />
            <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {active !== null && (
            <>
              <div className="absolute inset-y-0 w-px bg-input" style={{ left: `${x(active)}%` }} />
              <div
                className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chart-1 ring-2 ring-background"
                style={{ left: `${x(active)}%`, top: `${y(days[active].count)}%` }}
              />
              <p
                role="status"
                className="pointer-events-none absolute -top-2 whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-primary-foreground"
                style={{ left: `${x(active)}%`, transform: `translateX(${active > last / 2 ? "calc(-100% - 12px)" : "12px"})` }}
              >
                <b className="font-semibold">{days[active].count.toLocaleString("en-US")}</b> on {day(days[active].date)}
              </p>
            </>
          )}
        </div>
        <div className="mt-3 flex justify-between">
          {labels.map((i, n) => (
            <span key={i} className={n % 2 ? "hidden sm:inline" : ""}>
              {day(days[i].date)}
            </span>
          ))}
        </div>
      </div>
      <details className="mt-5">
        <summary className="w-fit cursor-pointer">Show as a table</summary>
        <table className="mt-3 w-full max-w-xs text-left tabular-nums">
          <thead>
            <tr>
              <th className="py-1 font-medium">Day</th>
              <th className="py-1 text-right font-medium">Visitors</th>
            </tr>
          </thead>
          <tbody>
            {[...days].reverse().map((d) => (
              <tr key={d.date} className="border-t">
                <td className="py-1">{day(d.date)}</td>
                <td className="py-1 text-right text-foreground">{d.count.toLocaleString("en-US")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
