import { siteConfig } from "@/config/site";
import { count, hasDatabase, sourceName } from "@/lib/stats";
import { isSignedIn } from "@/lib/stats-auth";

const BOTS = /bot|crawl|spider|preview|headless|lighthouse/i;

function fieldsFor(event: unknown, request: Request): string[] | null {
  if (typeof event !== "object" || event === null || !("type" in event)) return null;
  if (event.type === "message") return ["messages"];
  if (event.type === "click" && "project" in event) {
    const project = siteConfig.projects.find((p) => p.title === event.project);
    return project ? [`click:${project.title}`] : null;
  }
  if (event.type === "visit" && "from" in event && typeof event.from === "string") {
    const country = request.headers.get("x-vercel-ip-country") ?? "";
    return [
      "visits",
      `from:${sourceName(event.from, request.headers.get("host") ?? "")}`,
      `country:${/^[A-Z]{2}$/.test(country) ? country : "Unknown"}`,
    ];
  }
  return null;
}

export async function POST(request: Request) {
  const done = new Response(null, { status: 204 });
  if (!hasDatabase || process.env.VERCEL_ENV === "preview") return done;
  if (request.headers.get("sec-fetch-site") !== "same-origin") return new Response(null, { status: 403 });
  if (BOTS.test(request.headers.get("user-agent") ?? "") || (await isSignedIn())) return done;

  let fields: string[] | null = null;
  try {
    const body = await request.text();
    if (body.length <= 2000) fields = fieldsFor(JSON.parse(body), request);
  } catch {}
  if (!fields) return new Response(null, { status: 400 });

  try {
    await count(fields);
  } catch (error) {
    console.error("Could not save the stats", error);
  }
  return done;
}
