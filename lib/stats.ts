import { cambodiaDay } from "@/lib/day";

// Each day is one Redis hash of counts: "visits", "messages", "click:<project>", "from:<source>" and "country:<code>".
// Nothing about a single person is stored.
const KEEP_SECONDS = 100 * 86_400;
const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

export const hasDatabase = Boolean(url && token);

export async function redis(commands: (string | number)[][]): Promise<unknown[]> {
  const response = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(commands),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`Redis returned ${response.status}`);
  const results: { result?: unknown; error?: string }[] = await response.json();
  return results.map(({ result, error }) => {
    if (error) throw new Error(error);
    return result;
  });
}

export async function count(fields: string[]) {
  const key = `stats:${cambodiaDay()}`;
  await redis([...fields.map((field) => ["HINCRBY", key, field, 1]), ["EXPIRE", key, KEEP_SECONDS]]);
}

const sources: [string, RegExp][] = [
  ["Telegram", /telegram|^t\.me$/],
  ["LinkedIn", /linkedin|^lnkd\.in$/],
  ["GitHub", /github/],
  ["Google", /google/],
  ["Facebook", /facebook|messenger/],
  ["Instagram", /instagram/],
];

/** Names where a visitor came from. `from` is an address, or the word in a link such as /?from=telegram. */
export function sourceName(from: string, ownHost: string) {
  let host = from.toLowerCase();
  try {
    host = new URL(from).host;
  } catch {}
  if (!host || host === ownHost) return "Direct";
  return sources.find(([, pattern]) => pattern.test(host))?.[0] ?? "Other";
}

export type Row = { name: string; count: number };

export async function readStats(length: number) {
  const dates = Array.from({ length }, (_, i) => cambodiaDay(length - 1 - i));
  const hashes = (await redis(dates.map((date) => ["HGETALL", `stats:${date}`]))) as string[][];
  const totals = new Map<string, number>();
  const days = hashes.map((flat, i) => {
    let visits = 0;
    for (let j = 0; j < flat.length; j += 2) {
      const value = Number(flat[j + 1]);
      totals.set(flat[j], (totals.get(flat[j]) ?? 0) + value);
      if (flat[j] === "visits") visits = value;
    }
    return { date: dates[i], count: visits };
  });
  const rows = (prefix: string): Row[] =>
    [...totals]
      .filter(([field]) => field.startsWith(prefix))
      .map(([field, value]) => ({ name: field.slice(prefix.length), count: value }))
      .sort((a, b) => b.count - a.count);
  return {
    days,
    visits: totals.get("visits") ?? 0,
    messages: totals.get("messages") ?? 0,
    clicks: rows("click:"),
    sources: rows("from:"),
    countries: rows("country:"),
  };
}
